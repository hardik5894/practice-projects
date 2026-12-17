import { Page } from "@playwright/test";

export class TermsAndConditionsPageConstants {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

     // CMS Side Panel Menu Locators
     CMS_MENU = () => this.page.getByRole('menuitem', { name: 'CMS' });
     TERMS_AND_CONDITIONS_MENU = () => this.page.getByText('Terms and Conditions', { exact: true });
     
     // Terms and Conditions Page Locators
     BACK_ARROW = () => this.page.getByRole('button', { name: 'arrow-left' });
     SAVE_BUTTON = () => this.page.getByRole('button', { name: 'Save' });
     SUCCESS_MESSAGE = () => this.page.getByText('CMS updated successfully.');
     PRIVACY_CONTENT = () => this.page.getByRole('paragraph');
}
