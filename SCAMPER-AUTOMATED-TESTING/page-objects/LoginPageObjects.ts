import test, { Page, BrowserContext, expect } from "@playwright/test";
import { LoginPageContants } from "../page-constants/LoginPageConstants";
import { ActionUtils } from "../utils/action-utils";
import { APP_URLS } from "../playwright.config";

export class LoginPageObjects extends ActionUtils{
    page : Page;
    context: BrowserContext;
    loginPageConstants: LoginPageContants;

    constructor(page: Page, context: BrowserContext){
        super(page, context);
        this.page = page;
        this.context = context;
        this.loginPageConstants = new LoginPageContants(page);
    }

    // Admin Login Actions
    async openAdminLoginPage(){
        await test.step("Navigate to the Admin Login Page", async () => {
            await this.gotoURL(APP_URLS.superAdminURL);
        });
    }

    // School Admin Login Actions
    async openSchoolAdminLoginPage(){
        await test.step("Navigate to the School Admin Login Page", async () => {
            await this.gotoURL(APP_URLS.schoolAdminURL);
        });
    }

    // Teacher Login Actions
    async openTeacherLoginPage(){
        await test.step("Navigate to the Teacher Login Page", async () => {
            await this.gotoURL(APP_URLS.teacherURL);
        });
    }

    // Website Navigation
    async openWebsitePage(){
        await test.step("Navigate to the Website", async () => {
            await this.gotoURL(APP_URLS.websiteURL);
        });
    }

    // Admin Login Actions
    async adminLogin(username: string, password: string){
        await test.step("Admin Login", async () => {
            await this.loginPageConstants.EMAIL_INPUT().fill(username);
            await this.loginPageConstants.PASSWORD_INPUT().fill(password);
            await this.loginPageConstants.LOGIN_BUTTON().click();
        });
    }

    // School Admin Login Actions
    async schoolAdminLogin(username: string, password: string){
        await test.step("School Admin Login", async () => {
            await this.loginPageConstants.EMAIL_INPUT().fill(username);
            await this.loginPageConstants.PASSWORD_INPUT().fill(password);
            await this.loginPageConstants.LOGIN_BUTTON().click();
        });
    }

    // Teacher Login Actions
    async teacherLogin(username: string, password: string){
        await test.step("Teacher Login", async () => {
            await this.loginPageConstants.EMAIL_INPUT().fill(username);
            await this.loginPageConstants.PASSWORD_INPUT().fill(password);
            await this.loginPageConstants.LOGIN_BUTTON().click();
        });
    }

    // Logout Actions
    async logout(){
        await test.step("Logout from the platform", async () => {
            // Try to find user menu first (if logout is in a dropdown)
            const userMenu = this.loginPageConstants.USER_MENU();
            const isUserMenuVisible = await this.isElementVisible(userMenu, 3000);
            
            if (isUserMenuVisible) {
                await this.click(userMenu);
                await this.waitForTimeout(0.5);
            }
            
            // Click logout button
            await this.click(this.loginPageConstants.LOGOUT_BUTTON());
            await this.waitForActionToComplete();
            
            // If there's a confirmation dialog, confirm it
            const confirmButton = this.loginPageConstants.CONFIRM_LOGOUT_BUTTON();
            const isConfirmVisible = await this.isElementVisible(confirmButton, 2000);
            if (isConfirmVisible) {
                await this.click(confirmButton);
                await this.waitForActionToComplete();
            }
        });
    }

    // Verify logout successful
    async verifyLogoutSuccessful(){
        await test.step("Verify logout is successful", async () => {
            // Verify redirected to login page
            await expect(this.page, 'Should be redirected to login page after logout').toHaveURL(/.*signIn|.*login/i);
        });
    }
}
