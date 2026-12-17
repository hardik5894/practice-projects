import test, { BrowserContext, Page } from "@playwright/test";
import { PrivacyPolicyPageConstants } from "../page-constants/PrivacyPolicyPageConstants";
import { ActionUtils } from "../utils/action-utils";

export class PrivacyPolicyPageObjects extends ActionUtils {
    page: Page;
    context: BrowserContext;
    privacyPolicyPageConstants: PrivacyPolicyPageConstants;

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.page = page;
        this.context = context;
        this.privacyPolicyPageConstants = new PrivacyPolicyPageConstants(page);
    }

    // Navigate to Privacy Policy page
    async navigateToPrivacyPolicyPage() {
        await test.step('Navigate to Privacy Policy page', async () => {
            // Click on CMS menu in side panel
            await this.click(this.privacyPolicyPageConstants.CMS_MENU());
            await this.waitForActionToComplete();
            // Click on Privacy Policy under CMS menu
            await this.click(this.privacyPolicyPageConstants.PRIVACY_POLICY_MENU());
            await this.waitForActionToComplete();
        });
    }

    // Enter content in HTML editor
    async enterContentInEditor(content: string) {
        await test.step('Enter content in HTML editor', async () => {
            await this.waitUntilLocatorVisible(this.privacyPolicyPageConstants.HTML_EDITOR());
            await this.click(this.privacyPolicyPageConstants.HTML_EDITOR());
            await this.fill(this.privacyPolicyPageConstants.HTML_EDITOR(), content);
        });
    }

    // Clear and enter new content
    async updateContentInEditor(content: string) {
        await test.step('Update content in editor', async () => {
            const editor = this.privacyPolicyPageConstants.HTML_EDITOR();
            await this.waitUntilLocatorVisible(editor);
            await this.click(editor);
            // Select all and replace
            await this.page.keyboard.press('Control+A');
            await this.fill(editor, content);
        });
    }

    // Save privacy policy
    async savePrivacyPolicy() {
        await test.step('Save privacy policy', async () => {
            await this.click(this.privacyPolicyPageConstants.SAVE_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Complete edit and save flow
    async editAndSavePrivacyPolicy(content: string) {
        await test.step('Edit and save privacy policy', async () => {
            await this.updateContentInEditor(content);
            await this.savePrivacyPolicy();
        });
    }

    // Verify success message
    async verifyPrivacyPolicyUpdated() {
        await test.step('Verify privacy policy updated', async () => {
            await this.waitUntilLocatorVisible(this.privacyPolicyPageConstants.SUCCESS_MESSAGE());
        });
    }

    // Get current privacy policy content
    async getCurrentPrivacyPolicyContent(): Promise<string> {
        await test.step('Get current privacy policy content', async () => {
            const content = await this.getText(this.privacyPolicyPageConstants.PRIVACY_CONTENT());
            return content;
        });
    }
}
