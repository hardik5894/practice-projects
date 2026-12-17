import test, { BrowserContext, Page } from "@playwright/test";
import { ForgotPasswordPageConstants } from "../page-constants/ForgotPasswordPageConstants";
import { ActionUtils } from "../utils/action-utils";
import { verifyPasswordResetEmailSent } from "../utils/sendgrid-utils";
import { getPasswordResetTokenFromDatabase, constructResetPasswordLink } from "../utils/database-utils";
import { APP_URLS } from "../playwright.config";

export class ForgotPasswordPageObjects extends ActionUtils {
    page: Page;
    context: BrowserContext;
    forgotPasswordPageConstants: ForgotPasswordPageConstants;

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.page = page;
        this.context = context;
        this.forgotPasswordPageConstants = new ForgotPasswordPageConstants(page);
    }

    // Click on Forgot Password link
    async clickForgotPasswordLink() {
        await test.step('Click on Forgot Password link', async () => {
            await this.click(this.forgotPasswordPageConstants.FORGOT_PASSWORD_LINK());
            await this.waitForActionToComplete();
        });
    }

    // Enter email for password reset
    async enterEmailForReset(email: string) {
        await test.step('Enter email for password reset', async () => {
            await this.fill(this.forgotPasswordPageConstants.EMAIL_INPUT(), email);
        });
    }

    // Submit forgot password request
    async submitForgotPasswordRequest() {
        await test.step('Submit forgot password request', async () => {
            await this.click(this.forgotPasswordPageConstants.SUBMIT_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Complete forgot password flow
    async requestPasswordReset(email: string) {
        await test.step('Request password reset', async () => {
            await this.clickForgotPasswordLink();
            await this.enterEmailForReset(email);
            await this.submitForgotPasswordRequest();
        });
    }

    // Verify success message
    async verifyPasswordResetEmailSent() {
        await test.step('Verify password reset email sent', async () => {
            await this.waitUntilLocatorVisible(this.forgotPasswordPageConstants.SUCCESS_MESSAGE());
        });
    }

    // Get reset password link from email
    // Since SendGrid Activity Feed API doesn't provide email body content,
    // we retrieve the reset token from the application database
    async getResetPasswordLinkFromEmail(emailAddress: string, subject: string = 'Reset Password'): Promise<string> {
        return await test.step('Get reset password link from email', async () => {
            // Verify email was sent via SendGrid
            const emailSent = await verifyPasswordResetEmailSent(emailAddress, subject, 5);
            if (!emailSent) {
                throw new Error(`Password reset email not found for ${emailAddress}. Please check SendGrid configuration.`);
            }

            // Retrieve reset token from database
            try {
                const resetToken = await getPasswordResetTokenFromDatabase(emailAddress);
                
                if (!resetToken) {
                    throw new Error(`Reset token not found in database for ${emailAddress}`);
                }

                // Construct reset password link
                const resetLink = constructResetPasswordLink(resetToken, APP_URLS.websiteURL);
                return resetLink;
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : String(error);
                console.error('Error retrieving reset token from database:', errorMessage);
                console.error('Please implement getPasswordResetTokenFromDatabase in utils/database-utils.ts');
                throw error;
            }
        });
    }

    // Navigate to reset password page
    async navigateToResetPasswordPage(resetLink: string) {
        await test.step('Navigate to reset password page', async () => {
            await this.gotoURL(resetLink);
            await this.waitForPageToFullyLoad();
        });
    }

    // Enter new password
    async enterNewPassword(newPassword: string) {
        await test.step('Enter new password', async () => {
            await this.fill(this.forgotPasswordPageConstants.NEW_PASSWORD_INPUT(), newPassword);
        });
    }

    // Confirm new password
    async confirmNewPassword(confirmPassword: string) {
        await test.step('Confirm new password', async () => {
            await this.fill(this.forgotPasswordPageConstants.CONFIRM_PASSWORD_INPUT(), confirmPassword);
        });
    }

    // Submit password reset
    async submitPasswordReset() {
        await test.step('Submit password reset', async () => {
            await this.click(this.forgotPasswordPageConstants.RESET_PASSWORD_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Complete password reset flow
    async resetPassword(newPassword: string, confirmPassword: string) {
        await test.step('Reset password', async () => {
            await this.enterNewPassword(newPassword);
            await this.confirmNewPassword(confirmPassword);
            await this.submitPasswordReset();
        });
    }

    // Verify password reset success
    async verifyPasswordResetSuccess() {
        await test.step('Verify password reset success', async () => {
            await this.waitUntilLocatorVisible(this.forgotPasswordPageConstants.RESET_SUCCESS_MESSAGE());
        });
    }
}
