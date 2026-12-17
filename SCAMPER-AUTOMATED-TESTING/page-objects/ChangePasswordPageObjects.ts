import test, { BrowserContext, Page } from "@playwright/test";
import { ChangePasswordPageConstants } from "../page-constants/ChangePasswordPageConstants";
import { ActionUtils } from "../utils/action-utils";

export class ChangePasswordPageObjects extends ActionUtils {
    page: Page;
    context: BrowserContext;
    changePasswordPageConstants: ChangePasswordPageConstants;

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.page = page;
        this.context = context;
        this.changePasswordPageConstants = new ChangePasswordPageConstants(page);
    }

    // Navigate to Change Password page
    async navigateToChangePasswordPage() {
        await test.step('Navigate to Change Password page', async () => {
            await this.click(this.changePasswordPageConstants.CHANGE_PASSWORD_MENU());
            await this.waitForActionToComplete();
        });
    }

    // Enter current password
    async enterCurrentPassword(currentPassword: string) {
        await test.step('Enter current password', async () => {
            await this.fill(this.changePasswordPageConstants.CURRENT_PASSWORD_INPUT(), currentPassword);
        });
    }

    // Enter new password
    async enterNewPassword(newPassword: string) {
        await test.step('Enter new password', async () => {
            await this.fill(this.changePasswordPageConstants.NEW_PASSWORD_INPUT(), newPassword);
        });
    }

    // Enter confirm password
    async enterConfirmPassword(confirmPassword: string) {
        await test.step('Enter confirm password', async () => {
            await this.fill(this.changePasswordPageConstants.CONFIRM_PASSWORD_INPUT(), confirmPassword);
        });
    }

    // Click Change Password button
    async clickChangePasswordButton() {
        await test.step('Click Change Password button', async () => {
            await this.click(this.changePasswordPageConstants.CHANGE_PASSWORD_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Complete change password flow
    async changePassword(currentPassword: string, newPassword: string, confirmPassword: string) {
        await test.step('Change password', async () => {
            await this.enterCurrentPassword(currentPassword);
            await this.enterNewPassword(newPassword);
            await this.enterConfirmPassword(confirmPassword);
            await this.clickChangePasswordButton();
        });
    }

    // Verify password changed successfully
    async verifyPasswordChangedSuccessfully() {
        await test.step('Verify password changed successfully', async () => {
            await this.waitUntilLocatorVisible(this.changePasswordPageConstants.SUCCESS_MESSAGE());
        });
    }

    // Verify error message for incorrect current password
    async verifyIncorrectCurrentPasswordError() {
        await test.step('Verify incorrect current password error', async () => {
            await this.waitUntilLocatorVisible(this.changePasswordPageConstants.ERROR_MESSAGE());
        });
    }

    // Verify password mismatch error
    async verifyPasswordMismatchError() {
        await test.step('Verify password mismatch error', async () => {
            await this.waitUntilLocatorVisible(this.changePasswordPageConstants.PASSWORD_MISMATCH_ERROR());
        });
    }
}
