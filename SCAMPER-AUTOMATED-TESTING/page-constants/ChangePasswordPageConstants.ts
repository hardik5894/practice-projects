import { Page } from "@playwright/test";

export class ChangePasswordPageConstants {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Change Password Page Locators
    CHANGE_PASSWORD_MENU = () => this.page.locator('img');
    CURRENT_PASSWORD_INPUT = () => this.page.getByTestId('current-password-input');
    NEW_PASSWORD_INPUT = () => this.page.getByTestId('new-password-input');
    CONFIRM_PASSWORD_INPUT = () => this.page.getByTestId('confirm-password-input');
    CHANGE_PASSWORD_OPTION = () => this.page.getByRole('button', { name: 'Change password' });
    CHANGE_PASSWORD_SUBMIT_BUTTON = () => this.page.getByRole('button', { name: 'Save' });
    SUCCESS_MESSAGE = () => this.page.getByText('Password has been updated');
    ERROR_MESSAGE = () => this.page.getByText('The current password you');
    PASSWORD_MISMATCH_ERROR = () => this.page.getByText('Should be exactly same as the');
}
