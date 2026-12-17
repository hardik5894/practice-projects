import { Page } from "@playwright/test";
import { LoginPageConstants } from "./LoginPageConstants";

export class LoginPageObjects {
    page: Page;
    loginPageConstants: LoginPageConstants;
    constructor(page: Page) {
        this.page = page;
        this.loginPageConstants = new LoginPageConstants(this.page);
    }
    async loginApplication(username: string, password: string) {

        await this.loginPageConstants.username_InputField().fill(username);
        await this.loginPageConstants.password_InputField().fill(password);
        await this.loginPageConstants.signIn_Button().click();
    }

}