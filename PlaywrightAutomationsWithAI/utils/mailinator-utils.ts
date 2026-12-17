import { APIRequestContext, test, expect } from '@playwright/test';
import { ENVCONSTANTS } from './environment-constants';

export interface MailinatorMessageSummary {
    fromfull: string;
    headers: Record<string, any>;
    subject: string;
    from: string;
    id: string;
    to: string;
    time: number;
    seconds_ago: number;
    domain: string;
    origfrom: string;
    mrid: string;
    size: number;
    stream: string;
    msgType: string;
    source: string;
}

export interface MailinatorMessagePart {
    headers: Record<string, string>;
    body: string; // The HTML or text body
}

export interface MailinatorMessageDetail {
    fromfull: string;
    headers: Record<string, string>;
    subject: string;
    from: string;
    id: string;
    to: string;
    time: number;
    seconds_ago: number;
    domain: string;
    origfrom: string;
    mrid: string;
    size: number;
    stream: string;
    msgType: string;
    source: string;
    parts: MailinatorMessagePart[];
}

/**
 * Fetch messages from a Mailinator Inbox using the Message API.
 * @param request - Playwright APIRequestContext
 * @param inbox - The prefix of the email address (e.g., 'test1234' for 'test1234@mailinator.com')
 * @returns Array of message summaries
 */
export async function getMailinatorInbox(
    request: APIRequestContext,
    inbox: string
): Promise<MailinatorMessageSummary[]> {

    const domain = ENVCONSTANTS.MAILINATOR_DOMAIN || 'public';
    const url = `${ENVCONSTANTS.MAILINATOR_API_BASE_URL}/domains/${domain}/inboxes/${inbox}`;

    const response = await request.get(url);

    if (!response.ok()) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch Mailinator inbox. Status: ${response.status()} - ${errorText}`);
    }

    const data = await response.json();
    return data.msgs || [];
}

/**
 * Get a specific message details from Mailinator including the body.
 * @param request - Playwright APIRequestContext
 * @param inbox - The prefix of the email address
 * @param messageId - The unique ID of the message
 * @returns Full message details including HTML/Text parts
 */
export async function getMailinatorMessage(
    request: APIRequestContext,
    inbox: string,
    messageId: string
): Promise<MailinatorMessageDetail> {

    const domain = ENVCONSTANTS.MAILINATOR_DOMAIN || 'public';
    const url = `${ENVCONSTANTS.MAILINATOR_API_BASE_URL}/domains/${domain}/inboxes/${inbox}/messages/${messageId}`;

    const response = await request.get(url);

    if (!response.ok()) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch Mailinator message. Status: ${response.status()} - ${errorText}`);
    }

    return await response.json() as MailinatorMessageDetail;
}

/**
 * Utility to wait for an email to arrive with a specific subject.
 * @param request - Playwright APIRequestContext
 * @param inbox - The prefix of the email address
 * @param subject - The subject text to search for
 * @param maxRetries - Number of times to poll
 * @param waitMs - Delay between polls
 * @returns The message summary if found, null otherwise
 */
export async function waitForEmailWithSubject(
    request: APIRequestContext,
    inbox: string,
    subject: string,
    maxRetries: number = 10,
    waitMs: number = 3000
): Promise<MailinatorMessageSummary | null> {
    for (let i = 0; i < maxRetries; i++) {
        const messages = await getMailinatorInbox(request, inbox);
        const targetEmail = messages.find(msg => 
            msg.subject.toLowerCase().includes(subject.toLowerCase())
        );

        if (targetEmail) {
            return targetEmail;
        }

        // Wait before next retry
        await new Promise(resolve => setTimeout(resolve, waitMs));
    }

    return null;
}

/**
 * Wait for any email to arrive in a Mailinator inbox (no subject filter).
 * @param request - Playwright APIRequestContext
 * @param inbox - The prefix of the email address (e.g., 'test1234' for 'test1234@mailinator.com')
 * @param maxRetries - Number of times to poll
 * @param waitMs - Delay between polls
 * @returns The first message summary if found, null otherwise
 */
export async function waitForAnyMailinatorEmail(
    request: APIRequestContext,
    inbox: string,
    maxRetries: number = 10,
    waitMs: number = 3000
): Promise<MailinatorMessageSummary | null> {
    for (let i = 0; i < maxRetries; i++) {
        const messages = await getMailinatorInbox(request, inbox);

        if (messages.length > 0) {
            return messages[0];
        }

        // Wait before next retry
        await new Promise(resolve => setTimeout(resolve, waitMs));
    }

    return null;
}

/**
 * Assertion method to verify that an email with a specific subject was received.
 * @param request - Playwright APIRequestContext
 * @param inbox - The prefix of the email address
 * @param subject - The expected subject text
 * @param maxRetries - Max retry attempts for polling
 * @param waitMs - Milliseconds to wait between polling
 */
export async function verifyEmailWithSubjectIsReceived(
    request: APIRequestContext,
    inbox: string,
    subject: string,
    maxRetries: number = 15,
    waitMs: number = 3000
) {
    await test.step(`Verify email with subject "${subject}" is received in inbox "${inbox}"`, async () => {
        const emailSummary = await waitForEmailWithSubject(request, inbox, subject, maxRetries, waitMs);
        expect.soft(emailSummary, `Verify email with subject "${subject}" was received in Mailinator`).not.toBeNull();
    });
}

/**
 * Extracts the HTML body from a Mailinator message detail.
 * @param messageDetail - The full message details from Mailinator
 * @returns The HTML body string, or null if not found
 */
export function getHtmlContentFromEmail(messageDetail: MailinatorMessageDetail): string | null {
    const htmlPart = messageDetail.parts.find(p => 
        p.headers['content-type']?.includes('text/html')
    );
    return htmlPart ? htmlPart.body : null;
}
