import { LoginPage } from "../pages/LoginPage"
import { test as baseTest } from "@playwright/test";


type PomFixtureType = {
    loginPage: LoginPage;
}

export const test = baseTest.extend<PomFixtureType>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
});