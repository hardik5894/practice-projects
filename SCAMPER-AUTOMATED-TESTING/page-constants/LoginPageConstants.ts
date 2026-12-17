import { Page } from "@playwright/test";

export class LoginPageContants{
    page : Page;

    constructor(page: Page){
        this.page = page;
    }

    // Admin/school admin/teacher/student Login Page Locators
    EMAIL_INPUT = () => this.page.getByRole('textbox', { name: '* Email' });
    PASSWORD_INPUT = () => this.page.getByRole('textbox', { name: '* Password' });
    LOGIN_BUTTON = () => this.page.getByRole('button', { name: 'Login' });
    
    // Logout Locators
    LOGOUT_BUTTON = () => this.page.getByRole('button', { name: 'Logout' });
    USER_MENU = () => this.page.locator('img');
    CONFIRM_LOGOUT_BUTTON = () => this.page.getByRole('button', { name: 'Yes' });

}