import { expect, test } from "@playwright/test";
import axios from "axios";
import fs from "fs";
import os from "os";
import path from "path";
import { ENVCONSTANTS } from "./environment-constants";

const MAILDROP_LOCK_DIR = path.join(os.tmpdir(), "scamper-maildrop-lock");
const MAILDROP_LOCK_META_FILE = path.join(MAILDROP_LOCK_DIR, "owner.json");
const MAILDROP_RATE_LIMIT_FILE = path.join(os.tmpdir(), "scamper-maildrop-last-request.txt");

interface MaildropGraphqlError {
    message: string;
}

interface MaildropGraphqlResponse<T> {
    data?: T;
    errors?: MaildropGraphqlError[];
}

export interface MaildropMessageSummary {
    id: string;
    headerfrom: string;
    subject: string;
    date: string;
}

export interface MaildropMessageDetail extends MaildropMessageSummary {
    data?: string | null;
    html?: string | null;
}

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        const data = typeof error.response?.data === "string"
            ? error.response.data
            : JSON.stringify(error.response?.data || {});
        return `${error.message}${status ? ` (status ${status})` : ""}${data ? ` - ${data}` : ""}`;
    }

    return error instanceof Error ? error.message : String(error);
}

function isRetriableMaildropError(error: unknown): boolean {
    if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        if (status === 429 || (status !== undefined && status >= 500)) {
            return true;
        }
    }

    return /429|too many requests|econnreset|etimedout|socket hang up|eai_again|enotfound|network error|timeout/i.test(
        getErrorMessage(error)
    );
}

function getMaildropMailboxName(emailOrMailbox: string): string {
    return emailOrMailbox.split("@")[0].trim().toLowerCase();
}

function normalizeSubject(subject: string | undefined | null): string {
    return (subject || "")
        .replace(/[\u2010-\u2015]/g, "-")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
}

function clearStaleMaildropLock() {
    if (!fs.existsSync(MAILDROP_LOCK_DIR)) {
        return;
    }

    try {
        const meta = fs.existsSync(MAILDROP_LOCK_META_FILE)
            ? JSON.parse(fs.readFileSync(MAILDROP_LOCK_META_FILE, "utf8")) as { createdAt?: number }
            : {};
        const lockCreatedAt = typeof meta.createdAt === "number" ? meta.createdAt : fs.statSync(MAILDROP_LOCK_DIR).mtimeMs;

        if (Date.now() - lockCreatedAt > ENVCONSTANTS.MAILDROP_LOCK_TIMEOUT_MS) {
            fs.rmSync(MAILDROP_LOCK_DIR, { recursive: true, force: true });
        }
    } catch {
        fs.rmSync(MAILDROP_LOCK_DIR, { recursive: true, force: true });
    }
}

async function acquireMaildropLock(): Promise<() => void> {
    const startedAt = Date.now();

    while (Date.now() - startedAt < ENVCONSTANTS.MAILDROP_LOCK_TIMEOUT_MS) {
        clearStaleMaildropLock();

        try {
            fs.mkdirSync(MAILDROP_LOCK_DIR);
            fs.writeFileSync(
                MAILDROP_LOCK_META_FILE,
                JSON.stringify({ pid: process.pid, createdAt: Date.now() }),
                "utf8"
            );

            return () => {
                fs.rmSync(MAILDROP_LOCK_DIR, { recursive: true, force: true });
            };
        } catch (error) {
            // eslint-disable-next-line no-undef
            const nodeError = error as NodeJS.ErrnoException;

            if (nodeError.code !== "EEXIST") {
                throw error;
            }

            await sleep(250);
        }
    }

    throw new Error(`Timed out waiting for Maildrop access after ${ENVCONSTANTS.MAILDROP_LOCK_TIMEOUT_MS}ms.`);
}

async function throttleMaildropRequests() {
    let lastRequestCompletedAt = 0;

    if (fs.existsSync(MAILDROP_RATE_LIMIT_FILE)) {
        const rawValue = Number(fs.readFileSync(MAILDROP_RATE_LIMIT_FILE, "utf8"));
        lastRequestCompletedAt = Number.isFinite(rawValue) ? rawValue : 0;
    }

    const waitTime = ENVCONSTANTS.MAILDROP_MIN_REQUEST_INTERVAL_MS - (Date.now() - lastRequestCompletedAt);

    if (waitTime > 0) {
        await sleep(waitTime);
    }
}

async function runWithMaildropAccess<T>(operation: () => Promise<T>): Promise<T> {
    const releaseLock = await acquireMaildropLock();

    try {
        // Hold the lock until the request finishes so parallel tests queue behind the cooldown.
        await throttleMaildropRequests();
        return await operation();
    } finally {
        fs.writeFileSync(MAILDROP_RATE_LIMIT_FILE, `${Date.now()}`, "utf8");
        releaseLock();
    }
}

async function retryMaildropOperation<T>(
    operationName: string,
    operation: () => Promise<T>
): Promise<T> {
    let lastError: unknown;

    for (let attempt = 1; attempt <= ENVCONSTANTS.MAILDROP_REQUEST_RETRY_COUNT; attempt++) {
        try {
            return await runWithMaildropAccess(operation);
        } catch (error) {
            lastError = error;

            if (!isRetriableMaildropError(error) || attempt === ENVCONSTANTS.MAILDROP_REQUEST_RETRY_COUNT) {
                break;
            }

            const backoffMs = ENVCONSTANTS.MAILDROP_MIN_REQUEST_INTERVAL_MS * attempt;
            await sleep(backoffMs);
        }
    }

    throw new Error(`Maildrop ${operationName} failed after ${ENVCONSTANTS.MAILDROP_REQUEST_RETRY_COUNT} attempts. ${getErrorMessage(lastError)}`);
}

async function postMaildropGraphql<T>(
    query: string,
    variables: Record<string, string>
): Promise<T> {
    return await retryMaildropOperation("GraphQL request", async () => {
        const response = await axios.post<MaildropGraphqlResponse<T>>(
            ENVCONSTANTS.MAILDROP_API_URL,
            { query, variables },
            {
                headers: {
                    "Content-Type": "application/json"
                },
                timeout: ENVCONSTANTS.MAILDROP_REQUEST_TIMEOUT_MS
            }
        );

        if (response.data.errors?.length) {
            throw new Error(response.data.errors.map(error => error.message).join("; "));
        }

        if (!response.data.data) {
            throw new Error("Maildrop returned no data.");
        }

        return response.data.data;
    });
}

function sortMessagesNewestFirst(messages: MaildropMessageSummary[]): MaildropMessageSummary[] {
    return [...messages].sort((left, right) => Date.parse(right.date) - Date.parse(left.date));
}

export function getMaildropAddress(mailbox: string): string {
    return `${getMaildropMailboxName(mailbox)}@${ENVCONSTANTS.MAILDROP_DOMAIN}`;
}

export async function getMaildropInbox(mailbox: string): Promise<MaildropMessageSummary[]> {
    const query = `
        query GetInbox($mailbox: String!) {
            inbox(mailbox: $mailbox) {
                id
                headerfrom
                subject
                date
            }
        }
    `;

    const data = await postMaildropGraphql<{ inbox: MaildropMessageSummary[] }>(query, {
        mailbox: getMaildropMailboxName(mailbox)
    });

    return sortMessagesNewestFirst(data.inbox || []);
}

export async function getMaildropMessage(
    mailbox: string,
    messageId: string
): Promise<MaildropMessageDetail> {
    const query = `
        query GetMessage($mailbox: String!, $id: String!) {
            message(mailbox: $mailbox, id: $id) {
                id
                headerfrom
                subject
                date
                data
                html
            }
        }
    `;

    const data = await postMaildropGraphql<{ message: MaildropMessageDetail }>(query, {
        mailbox: getMaildropMailboxName(mailbox),
        id: messageId
    });

    if (!data.message) {
        throw new Error(`Maildrop message "${messageId}" was not found in mailbox "${mailbox}".`);
    }

    return data.message;
}

export async function waitForAnyEmail(
    mailbox: string,
    maxRetries: number = 10,
    waitMs: number = 5000
): Promise<MaildropMessageSummary | null> {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const messages = await getMaildropInbox(mailbox);

            if (messages.length > 0) {
                return messages[0];
            }
        } catch (error) {
            if (!isRetriableMaildropError(error) || i === maxRetries - 1) {
                throw error;
            }
        }

        await sleep(waitMs);
    }

    return null;
}

export async function waitForEmailWithSubject(
    mailbox: string,
    subject: string,
    maxRetries: number = 10,
    waitMs: number = 5000
): Promise<MaildropMessageSummary | null> {
    const normalizedSubject = normalizeSubject(subject);

    for (let i = 0; i < maxRetries; i++) {
        try {
            const messages = await getMaildropInbox(mailbox);
            const targetEmail = messages.find((message) =>
                normalizeSubject(message.subject).includes(normalizedSubject)
            );

            if (targetEmail) {
                return targetEmail;
            }
        } catch (error) {
            if (!isRetriableMaildropError(error) || i === maxRetries - 1) {
                throw error;
            }
        }

        await sleep(waitMs);
    }

    return null;
}

export async function verifyAnyEmailIsReceived(
    mailbox: string,
    maxRetries: number = 15,
    waitMs: number = 5000
) {
    await test.step(`Verify at least one email is received in Maildrop mailbox "${mailbox}"`, async () => {
        const emailSummary = await waitForAnyEmail(mailbox, maxRetries, waitMs);

        if (!emailSummary) {
            const latestMessages = await getMaildropInbox(mailbox).catch(() => []);
            const visibleSubjects = latestMessages
                .slice(0, 5)
                .map((message) => `"${message.subject}"`)
                .join(", ");

            expect(
                emailSummary,
                `Verify at least one email was received in Maildrop. Latest visible subjects: ${visibleSubjects || "none"}`
            ).not.toBeNull();
        }
    });
}

export async function verifyEmailWithSubjectIsReceived(
    mailbox: string,
    subject: string,
    maxRetries: number = 15,
    waitMs: number = 5000
) {
    await test.step(`Verify email with subject "${subject}" is received in Maildrop mailbox "${mailbox}"`, async () => {
        const emailSummary = await waitForEmailWithSubject(mailbox, subject, maxRetries, waitMs);

        if (!emailSummary) {
            const latestMessages = await getMaildropInbox(mailbox).catch(() => []);
            const visibleSubjects = latestMessages
                .slice(0, 5)
                .map((message) => `"${message.subject}"`)
                .join(", ");

            expect(
                emailSummary,
                `Verify email with subject "${subject}" was received in Maildrop. Latest visible subjects: ${visibleSubjects || "none"}`
            ).not.toBeNull();
        }
    });
}

export function getHtmlContentFromEmail(messageDetail: MaildropMessageDetail): string | null {
    return messageDetail.html || messageDetail.data || null;
}
