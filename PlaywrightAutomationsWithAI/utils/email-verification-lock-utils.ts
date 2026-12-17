import fs from "fs";
import os from "os";
import path from "path";

const EMAIL_VERIFICATION_LOCK_DIR = path.join(os.tmpdir(), "scamper-email-verification-lock");
const EMAIL_VERIFICATION_LOCK_META_FILE = path.join(EMAIL_VERIFICATION_LOCK_DIR, "owner.json");
const EMAIL_VERIFICATION_LOCK_TIMEOUT_MS = 30 * 60 * 1000;
const EMAIL_VERIFICATION_POLL_MS = 500;

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function clearStaleEmailVerificationLock() {
    if (!fs.existsSync(EMAIL_VERIFICATION_LOCK_DIR)) {
        return;
    }

    try {
        const meta = fs.existsSync(EMAIL_VERIFICATION_LOCK_META_FILE)
            ? JSON.parse(fs.readFileSync(EMAIL_VERIFICATION_LOCK_META_FILE, "utf8")) as { createdAt?: number }
            : {};
        const lockCreatedAt = typeof meta.createdAt === "number"
            ? meta.createdAt
            : fs.statSync(EMAIL_VERIFICATION_LOCK_DIR).mtimeMs;

        if (Date.now() - lockCreatedAt > EMAIL_VERIFICATION_LOCK_TIMEOUT_MS) {
            fs.rmSync(EMAIL_VERIFICATION_LOCK_DIR, { recursive: true, force: true });
        }
    } catch {
        fs.rmSync(EMAIL_VERIFICATION_LOCK_DIR, { recursive: true, force: true });
    }
}

async function acquireEmailVerificationLock(lockName: string): Promise<() => void> {
    const startedAt = Date.now();

    while (Date.now() - startedAt < EMAIL_VERIFICATION_LOCK_TIMEOUT_MS) {
        clearStaleEmailVerificationLock();

        try {
            fs.mkdirSync(EMAIL_VERIFICATION_LOCK_DIR);
            fs.writeFileSync(
                EMAIL_VERIFICATION_LOCK_META_FILE,
                JSON.stringify({ pid: process.pid, lockName, createdAt: Date.now() }),
                "utf8"
            );

            return () => {
                fs.rmSync(EMAIL_VERIFICATION_LOCK_DIR, { recursive: true, force: true });
            };
        } catch (error) {
            // eslint-disable-next-line no-undef
            const nodeError = error as NodeJS.ErrnoException;

            if (nodeError.code !== "EEXIST") {
                throw error;
            }

            await sleep(EMAIL_VERIFICATION_POLL_MS);
        }
    }

    throw new Error(`Timed out waiting for email verification lock "${lockName}".`);
}

export async function runWithEmailVerificationLock<T>(
    lockName: string,
    callback: () => Promise<T>
): Promise<T> {
    const releaseLock = await acquireEmailVerificationLock(lockName);

    try {
        return await callback();
    } finally {
        releaseLock();
    }
}
