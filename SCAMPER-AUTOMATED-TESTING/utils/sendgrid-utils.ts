import axios from 'axios';
import { ENVCONSTANTS } from './environment-constants';

/**
 * SendGrid Email Utilities
 * Used for fetching emails sent via SendGrid for testing purposes
 * 
 * Note: SendGrid Activity Feed API doesn't provide email body content.
 * Options for getting reset password links:
 * 1. Use SendGrid Event Webhook to capture email content
 * 2. Retrieve reset token from your application database
 * 3. Construct reset link if you know the pattern
 */

export interface SendGridEmail {
    msg_id: string;
    from_email: string;
    to_email: string;
    subject: string;
    timestamp: number;
    status: string;
}

/**
 * Fetch emails from SendGrid Activity Feed API
 */
export async function fetchEmailsFromSendGrid(
    toEmail?: string,
    subject?: string,
    maxAgeMinutes: number = 5
): Promise<SendGridEmail[]> {
    try {
        // Validate SendGrid credentials
        if (!ENVCONSTANTS.SENDGRID_API_KEY) {
            throw new Error('SENDGRID_API_KEY is not set. Please configure it in your .env file.');
        }

        const startTime = new Date();
        startTime.setMinutes(startTime.getMinutes() - maxAgeMinutes);
        const startTimestamp = Math.floor(startTime.getTime() / 1000);

        // Build query parameters for SendGrid Activity Feed API
        const queryParams: any = {
            limit: 100,
            start_time: startTimestamp
        };

        if (toEmail) {
            queryParams.query = `to_email:"${toEmail}"`;
        }

        const response = await axios.get(
            `${ENVCONSTANTS.SENDGRID_API_BASE_URL}/v3/messages`,
            {
                headers: {
                    'Authorization': `Bearer ${ENVCONSTANTS.SENDGRID_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                params: queryParams
            }
        );

        let emails = response.data.messages || [];

        // Filter by subject if provided
        if (subject) {
            const normalizedSubject = normalizeSubject(subject);
            emails = emails.filter((email: SendGridEmail) => {
                const normalizedEmailSubject = normalizeSubject(email.subject);
                return normalizedEmailSubject.includes(normalizedSubject);
            });
        }

        return emails;
    } catch (error: any) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        
        if (error.response?.status === 401 || error.response?.status === 403) {
            console.error('❌ SendGrid API Authentication Failed');
            console.error('Please check your SendGrid API key in .env file:');
            console.error('  - SENDGRID_API_KEY');
            throw new Error('SendGrid API authentication failed. Please check your API key in .env file.');
        }
        
        console.error('Error fetching emails from SendGrid:', errorMessage);
        throw error;
    }
}

/**
 * Fetch a specific email by subject and recipient
 */
export async function fetchSpecificEmailFromSendGrid(
    toEmail: string,
    subject: string,
    maxAgeMinutes: number = 5
): Promise<SendGridEmail> {
    const emails = await fetchEmailsFromSendGrid(toEmail, subject, maxAgeMinutes);
    
    if (emails.length === 0) {
        throw new Error(
            `No email found with subject "${subject}" sent to "${toEmail}" within the last ${maxAgeMinutes} minutes.`
        );
    }

    // Return the most recent email
    return emails[0];
}

/**
 * Verify that password reset email was sent via SendGrid
 * This checks if an email with the given subject was sent to the recipient
 */
export async function verifyPasswordResetEmailSent(
    toEmail: string,
    subject: string = 'Reset Password',
    maxAgeMinutes: number = 5
): Promise<boolean> {
    try {
        const email = await fetchSpecificEmailFromSendGrid(toEmail, subject, maxAgeMinutes);
        return !!email;
    } catch (error) {
        return false;
    }
}

/**
 * Normalize email subject for comparison
 */
function normalizeSubject(subject: string): string {
    return subject.replace(/\s+/g, ' ').trim().toLowerCase();
}
