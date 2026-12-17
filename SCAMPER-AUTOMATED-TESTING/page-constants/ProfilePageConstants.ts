import { Page } from "@playwright/test";

export class ProfilePageConstants {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Profile Edit Locators
    FIRST_NAME_INPUT = () => this.page.getByRole('textbox', { name: '* First Name' });
    LAST_NAME_INPUT = () => this.page.getByRole('textbox', { name: '* Last Name' });
    PHONE_COUNTRY_CODE_DROPDOWN = () => this.page.locator('#root').getByText('+');
    PHONE_INPUT = () => this.page.getByRole('textbox', { name: '* Phone' });
    PROFILE_PICTURE_EDIT_ICON = () => this.page.getByRole('button', { name: 'edit' });
    
    // Read-only/Disabled Fields
    USER_ROLE_DROPDOWN = () => this.page.getByText('Admin', { exact: true }); // Disabled - not editable
    EMAIL_INPUT = () => this.page.getByText('Admin', { exact: true }); // Disabled - not editable
    
    // Buttons
    SAVE_BUTTON = () => this.page.getByRole('button', { name: 'Save' });
    CANCEL_BUTTON = () => this.page.getByRole('button', { name: 'Cancel' });
    SUCCESS_MESSAGE = () => this.page.getByText('Profile has been upated');
}
