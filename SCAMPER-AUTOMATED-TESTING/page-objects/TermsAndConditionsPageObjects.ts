import test, { BrowserContext, Page } from "@playwright/test";
import { TermsAndConditionsPageConstants } from "../page-constants/TermsAndConditionsPageConstants";
import { ActionUtils } from "../utils/action-utils";

export class TermsAndConditionsPageObjects extends ActionUtils {
    page: Page;
    context: BrowserContext;
    termsAndConditionsPageConstants: TermsAndConditionsPageConstants;

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.page = page;
        this.context = context;
        this.termsAndConditionsPageConstants = new TermsAndConditionsPageConstants(page);
    }

    // Navigate to Terms and Conditions page
    async navigateToTermsAndConditionsPage() {
        await test.step('Navigate to Terms and Conditions page', async () => {
            await this.click(this.termsAndConditionsPageConstants.TERMS_AND_CONDITIONS_MENU());
            await this.waitForActionToComplete();
        });
    }

    // Click Edit button
    async clickEditButton() {
        await test.step('Click Edit button', async () => {
            await this.click(this.termsAndConditionsPageConstants.EDIT_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Enter content in HTML editor
    async enterContentInEditor(content: string) {
        await test.step('Enter content in HTML editor', async () => {
            await this.waitUntilLocatorVisible(this.termsAndConditionsPageConstants.HTML_EDITOR());
            await this.click(this.termsAndConditionsPageConstants.HTML_EDITOR());
            await this.fill(this.termsAndConditionsPageConstants.HTML_EDITOR(), content);
        });
    }

    // Clear and enter new content
    async updateContentInEditor(content: string) {
        await test.step('Update content in editor', async () => {
            const editor = this.termsAndConditionsPageConstants.HTML_EDITOR();
            await this.waitUntilLocatorVisible(editor);
            await this.click(editor);
            // Select all and replace
            await this.page.keyboard.press('Control+A');
            await this.fill(editor, content);
        });
    }

    // Save terms and conditions
    async saveTermsAndConditions() {
        await test.step('Save terms and conditions', async () => {
            await this.click(this.termsAndConditionsPageConstants.SAVE_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Complete edit and save flow
    async editAndSaveTermsAndConditions(content: string) {
        await test.step('Edit and save terms and conditions', async () => {
            await this.clickEditButton();
            await this.updateContentInEditor(content);
            await this.saveTermsAndConditions();
        });
    }

    // Verify success message
    async verifyTermsAndConditionsUpdated() {
        await test.step('Verify terms and conditions updated', async () => {
            await this.waitUntilLocatorVisible(this.termsAndConditionsPageConstants.SUCCESS_MESSAGE());
        });
    }

    // Get current terms content
    async getCurrentTermsContent(): Promise<string> {
        await test.step('Get current terms content', async () => {
            const content = await this.getText(this.termsAndConditionsPageConstants.TERMS_CONTENT());
            return content;
        });
    }
}
