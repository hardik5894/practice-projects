import { Page } from "@playwright/test";

export class ForgotPasswordPageConstants {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Forgot Password Page Locators
    FORGOT_PASSWORD_LINK = () => this.page.getByText('Forgot Password?');
    EMAIL_INPUT = () => this.page.getByRole('textbox', { name: '* Email' });
    SUBMIT_BUTTON = () => this.page.getByRole('button', { name: 'Send Link' });
    SUCCESS_MESSAGE = () => this.page.getByText('A password reset link has');
    ERROR_MESSAGE = () => this.page.getByText('Account does not exist.');
    
    // Reset Password Page Locators
    NEW_PASSWORD_INPUT = () => this.page.getByRole('textbox', { name: 'Enter your new password', exact: true });
    CONFIRM_PASSWORD_INPUT = () => this.page.getByRole('textbox', { name: 'Re-Enter your new password' });
    RESET_PASSWORD_BUTTON = () => this.page.getByRole('button', { name: 'Reset Password' });
    RESET_SUCCESS_MESSAGE = () => this.page.getByText('Your password has been reset');
}
