import { Page } from "@playwright/test";

export class LoginPageConstants {


    readonly page: Page;

    constructor(page: Page) {
        this.page = page;

    }
    username_InputField = () => this.page.locator("[id='username']");
    password_InputField = () => this.page.locator("[id='password']");
    signIn_Button = () => this.page.locator("[id='signInBtn']");
}