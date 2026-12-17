import { Page } from "@playwright/test";

export class PrivacyPolicyPageConstants {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // CMS Side Panel Menu Locators
    CMS_MENU = () => this.page.getByRole('menuitem', { name: 'CMS' });
    PRIVACY_POLICY_MENU = () => this.page.locator('#rc-menu-uuid-40272-5-15-popup').getByText('Privacy Policy');
    
    // Privacy Policy Page Locators
    BACK_ARROW = () => this.page.getByRole('button', { name: 'arrow-left' });
    SAVE_BUTTON = () => this.page.getByRole('button', { name: 'Save' });
    SUCCESS_MESSAGE = () => this.page.getByText('CMS updated successfully.');
    PRIVACY_CONTENT = () => this.page.getByText('1. Information We CollectWe');
}
