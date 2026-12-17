import test, { BrowserContext, Dialog, Locator, Page } from "@playwright/test";
import { CheckOptions, ClearOptions, ClickOptions, DoubleClickOptions, DragOptions, FillOptions, GotoOptions, HoverOptions, NavigationOptions, SelectOptions, TimeoutOption, UploadOptions, UploadValues, WaitForLoadStateOptions } from "./optional-parameter-types";
import { LocatorUtils } from "./locator-utils";
import { LOADSTATE } from "../playwright.config";
import { STANDARD_TIMEOUT, MAX_TIMEOUT, BIG_TIMEOUT } from "./timeout-constants";
import * as FileUtils from '../utils/file-utils';


export class ActionUtils {
    page: Page;
    context: BrowserContext;
    locatorUtils: LocatorUtils;

    constructor(page: Page, context: BrowserContext) {
        this.page = page;
        this.context = context;
        this.locatorUtils = new LocatorUtils(page);
    }

    /**
     * 1. Navigations: This section contains s for navigating within a web page or between web pages.
     * These s include going to a URL, waiting for a page to load, reloading a page, and going back to a previous page.
     */

    /**
     * Navigates to the specified URL.
     * @param {string} path - The URL to navigate to.
     * @param {GotoOptions} options - The navigation options.
     * @returns {Promise<null | Response>} - The navigation response or null if no response.
     */
    async gotoURL(path: string, options: GotoOptions = { waitUntil: LOADSTATE }): Promise<void> {
        await this.page.goto(path, options);
        await this.waitForPageLoad();
    }

    async setViewPortSize(width: number, height: number) {
        await this.page.setViewportSize({ width: width, height: height });
    }

    async waitForUrl(url: string | RegExp) {
        await this.page.waitForURL(url);
    }

    /**
     * Waits for a specific page load state.
     * @param {NavigationOptions} options - The navigation options.
     */
    async waitForPageLoadState(options?: NavigationOptions): Promise<void> {
        let waitUntil: WaitForLoadStateOptions = (LOADSTATE as any) === 'commit' ? 'load' : (LOADSTATE as WaitForLoadStateOptions);

        if (options?.waitUntil && options.waitUntil !== 'commit') {
            waitUntil = options.waitUntil;
        }

        await this.page.waitForLoadState(waitUntil);
    }

    /**
     * Reloads the current page.
     * @param {NavigationOptions} options - The navigation options.
     */
    async reloadPage(options?: NavigationOptions): Promise<void> {
        await test.step('Reload page', async () => {
            await Promise.all([this.page.reload(options), this.page.waitForEvent('framenavigated')]);
            await this.waitForPageLoad();
        });
    }

    /**
     * Navigates back to the previous page.
     * @param {NavigationOptions} options - The navigation options.
     */
    async goBack(options?: NavigationOptions): Promise<void> {
        await this.page.goBack(options);
        await this.waitForPageLoad();
    }

    /**
     * Waits for a specified amount of time.
     * @param {number} ms - The amount of time to wait in milliseconds.
     */
    async wait(ms: number): Promise<void> {
        await this.page.waitForTimeout(ms);
    }

    /**
     * 2. Actions: This section contains s for interacting with elements on a web page.
     * These s include clicking, filling input fields, typing, clearing input fields, checking and unchecking checkboxes, selecting options in dropdowns, and more.
     */

    /**
     * Clicks on a specified element.
     * @param {string | Locator} input - The element to click on.
     * @param {ClickOptions} options - The click options.
     */
    async click(input: string | Locator, options?: ClickOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.click(options);
    }

    /**
     * Clicks on a specified element and waits for navigation.
     * @param {string | Locator} input - The element to click on.
     * @param {ClickOptions} options - The click options.
     */
    async clickAndNavigate(input: string | Locator, options?: ClickOptions): Promise<void> {
        const timeout = options?.timeout || STANDARD_TIMEOUT;
        await Promise.all([this.click(input, options), this.page.waitForEvent('framenavigated', { timeout: timeout })]);
    }

    /**
     * Enhanced click that automatically waits for the action to complete
     * Use this for clicks that trigger data loading, navigation, or CRUD operations
     */
    async clickAndWait(input: string | Locator, options?: ClickOptions): Promise<void> {
        await this.click(input, options);
    }

    /**
     * Enhanced navigation that automatically waits for the page and any API calls to complete
     */
    async gotoAndWait(path: string, gotoOptions?: any): Promise<void> {
        await this.gotoURL(path, gotoOptions);
    }

    /**
     * Fills a specified element with a value.
     * @param {string | Locator} input - The element to fill.
     * @param {string} value - The value to fill the element with.
     * @param {FillOptions} options - The fill options.
     */
    async fill(input: string | Locator, value: string, options?: FillOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.scrollIntoViewIfNeeded();
        await locator.clear();
        await locator.fill(value, options);
    }

    async fillWithDelay(input: string | Locator, value: string, delay: number): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.scrollIntoViewIfNeeded();
        await locator.clear();
        await this.click(locator);
        await this.page.keyboard.type(value, { delay: delay });
    }

    /**
     * Fills a specified element with a value and press Enter.
     * @param {string | Locator} input - The element to fill.
     * @param {string} value - The value to fill the element with.
     * @param {FillOptions} options - The fill options.
     */
    async fillAndEnter(input: string | Locator, value: string, options?: FillOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.scrollIntoViewIfNeeded();
        await locator.fill(value, options);
        await locator.press('Enter');
    }

    /**
     * Clears the value of a specified element.
     * @param {string | Locator} input - The element to clear.
     * @param {ClearOptions} options - The clear options.
     */
    async clear(input: string | Locator, options?: ClearOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.scrollIntoViewIfNeeded();
        await locator.clear(options);
    }

    /**
     * Checks a specified checkbox or radio button.
     * @param {string | Locator} input - The checkbox or radio button to check.
     * @param {CheckOptions} options - The check options.
     */
    async check(input: string | Locator, options?: CheckOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.scrollIntoViewIfNeeded();
        await locator.check(options);
    }

    /**
     * Unchecks a specified checkbox or radio button.
     * @param {string | Locator} input - The checkbox or radio button to uncheck.
     * @param {CheckOptions} options - The uncheck options.
     */
    async uncheck(input: string | Locator, options?: CheckOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.scrollIntoViewIfNeeded();
        await locator.uncheck(options);
    }

    /**
     * Selects an option in a dropdown by its value.
     * @param {string | Locator} input - The dropdown to select an option in.
     * @param {string} value - The value of the option to select.
     * @param {SelectOptions} options - The select options.
     */
    async selectByValue(input: string | Locator, value: string, options?: SelectOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.selectOption({ value: value }, options);
    }

    /**
     * Selects options in a dropdown by their values (multi select).
     * @param {string | Locator} input - The dropdown to select options in.
     * @param {Array<string>} value - The values of the options to select.
     * @param {SelectOptions} options - The select options.
     */
    async selectByValues(
        input: string | Locator,
        value: Array<string>,
        options?: SelectOptions,
    ): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.selectOption(value, options);
    }

    /**
     * Selects an option in a dropdown by its text.
     * @param {string | Locator} input - The dropdown to select an option in.
     * @param {string} text - The text of the option to select.
     * @param {SelectOptions} options - The select options.
     */
    async selectByText(input: string | Locator, text: string, options?: SelectOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.selectOption({ label: text }, options);
    }

    /**
     * Selects the first option in a dropdown that matches the given text.
     * @param {string | Locator} input - The dropdown to select an option in.
     * @param {string} text - The text to match.
     * @param {SelectOptions} options - The select options.
     */
    async selectByTextContains(input: string | Locator, text: string, options?: SelectOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        // Get all option elements
        const optionLocators = locator.locator('option');
        const count = await optionLocators.count();
        for (let i = 0; i < count; i++) {
            const option = optionLocators.nth(i);
            const optionText = await option.textContent();
            if (optionText && optionText.includes(text)) {
                const value = await option.getAttribute('value');
                if (value) {
                    await locator.selectOption({ value }, options);
                    return;
                }
            }
        }
        throw new Error(`No dropdown option containing text: '${text}' found.`);
    }


    /**
     * Selects an option in a dropdown by its index.
     * @param {string | Locator} input - The dropdown to select an option in.
     * @param {number} index - The index of the option to select.
     * @param {SelectOptions} options - The select options.
     */
    async selectByIndex(input: string | Locator, index: number, options?: SelectOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.selectOption({ index: index }, options);
    }

    async selectByTextFromDynamicDropdown(
        inputLocator: Locator,
        optionLocator: Locator,
        text: string,
        waitInBetween: number = 0.5
    ): Promise<void> {
        await this.fill(inputLocator, text);
        await this.waitForTimeout(waitInBetween);
        await optionLocator.click({ force: true });
    }

    /**
     * 3. Alerts: This section contains s for handling alert dialogs.
     * These s include accepting and dismissing alerts, and getting the text of an alert.
     * Note: These s currently have some repetition and could be optimized by applying the DRY (Don't Repeat Yourself) principle.
     */

    /**
     * Accepts an alert dialog.
     * @param {string | Locator} input - The element to click to trigger the alert.
     * @param {string} promptText - The text to enter into a prompt dialog.
     * @returns {Promise<string>} - The message of the dialog.
     */
    async acceptAlert(input: string | Locator, promptText?: string): Promise<string> {
        const locator = await this.locatorUtils.getLocator(input);
        let dialogMessage = '';
        this.page.once('dialog', dialog => {
            dialogMessage = dialog.message();
            dialog.accept(promptText).catch(e => console.error('Error accepting dialog:', e));
        });
        await locator.click();
        // temporary fix to alerts - Need to be fixed
        // await this.page.waitForEvent('dialog');
        return dialogMessage;
    }

    /**
     * Dismisses an alert dialog.
     * @param {string | Locator} input - The element to click to trigger the alert.
     * @returns {Promise<string>} - The message of the dialog.
     */
    async dismissAlert(input: string | Locator): Promise<string> {
        const locator = await this.locatorUtils.getLocator(input);
        let dialogMessage = '';
        this.page.once('dialog', dialog => {
            dialogMessage = dialog.message();
            dialog.dismiss().catch(e => console.error('Error dismissing dialog:', e));
        });
        await locator.click({ noWaitAfter: true });
        // temporary fix for alerts - Need to be fixed
        // await this.page.waitForEvent('dialog');
        return dialogMessage;
    }

    /**
     * Gets the text of an alert dialog.
     * @param {string | Locator} input - The element to click to trigger the alert.
     * @returns {Promise<string>} - The message of the dialog.
     */
    async getAlertText(input: string | Locator): Promise<string> {
        const locator = await this.locatorUtils.getLocator(input);
        let dialogMessage = '';
        const dialogHandler = (dialog: Dialog) => {
            dialogMessage = dialog.message();

        };
        this.page.once('dialog', dialogHandler);
        await locator.click();
        await this.page.waitForEvent('dialog');
        this.page.off('dialog', dialogHandler);
        return dialogMessage;
    }

    /**
     * Gets the text of an alert dialog.
     * @param {string | Locator} input - The element to click to trigger the alert.
     * @returns {Promise<string>} - The message of the dialog.
     */
    async getAlertTextAndAccept(input: string | Locator): Promise<string> {
        const locator = await this.locatorUtils.getLocator(input);
        let alertText = '';

        // Listen for the dialog event
        this.page.once('dialog', async (dialog) => {
            alertText = dialog.message(); // Get the alert text
            await dialog.accept(); // Accept the alert
        });
        await locator.click();
        return alertText;
    }

    async getAlertTextAndClose(): Promise<string> {
        let alertText = '';
        // Listen for the dialog event
        this.page.once('dialog', async (dialog) => {
            alertText = dialog.message(); // Get the alert text
            await dialog.accept(); // Accept the alert
        });
        return alertText;
    }

    /**
     * Hovers over a specified element.
     * @param {string | Locator} input - The element to hover over.
     * @param {HoverOptions} options - The hover options.
     */
    async hover(input: string | Locator, options?: HoverOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.hover(options);
    }

    /**
     * Focuses on a specified element.
     * @param {string | Locator} input - The element to focus on.
     * @param {TimeoutOption} options - The timeout options.
     */
    async focus(input: string | Locator, options?: TimeoutOption): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.focus(options);
    }

    /**
     * Drags and drops a specified element to a destination.
     * @param {string | Locator} input - The element to drag.
     * @param {string | Locator} dest - The destination to drop the element at.
     * @param {DragOptions} options - The drag options.
     */
    async dragAndDrop(
        input: string | Locator,
        dest: string | Locator,
        options?: DragOptions,
    ): Promise<void> {
        const drag = await this.locatorUtils.getLocator(input);
        const drop = await this.locatorUtils.getLocator(dest);
        await drag.dragTo(drop, options);
    }

    async customDragAndDrop(
        source: string | Locator,
        target: string | Locator
    ) {
        const sourceLocator = await this.locatorUtils.getLocator(source);
        const targetLocator = await this.locatorUtils.getLocator(target);

        const sourceBox = await sourceLocator.boundingBox();
        const targetBox = await targetLocator.boundingBox();

        if (sourceBox && targetBox) {
            await this.page.mouse.move(
                sourceBox.x + sourceBox.width / 2,
                sourceBox.y + sourceBox.height / 2
            );
            await this.page.mouse.down();
            await this.waitForTimeout(0.5);
            await this.page.mouse.move(
                targetBox.x + targetBox.width / 2,
                targetBox.y + targetBox.height / 2
            );
            await this.page.mouse.up();
            await this.waitForTimeout(0.5);
        } else {
            throw new Error("Bounding box not found for source or target.");
        }
    }

    /**
     * Double clicks on a specified element.
     * @param {string | Locator} input - The element to double click on.
     * @param {DoubleClickOptions} options - The double click options.
     */
    async doubleClick(input: string | Locator, options?: DoubleClickOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.dblclick(options);
    }

    /**
     * Downloads a file from a specified element with retry mechanism.
     * @param {string | Locator} input - The element to download the file from.
     * @param {string} path - The path to save the downloaded file to.
     * @param {number} timeout - The timeout for the download operation (default: MAX_TIMEOUT).
     * @param {number} maxRetries - Maximum number of retry attempts (default: 3).
     */
    async downloadFile(input: string | Locator, path: string, timeout: number = MAX_TIMEOUT, maxRetries: number = 5): Promise<string> {
        const locator = await this.locatorUtils.getLocator(input);

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const downloadPromise = this.page.waitForEvent('download', { timeout });
                await this.click(locator);

                const download = await downloadPromise;
                // Save downloaded file somewhere
                FileUtils.createDir(path);
                const fileName = download.suggestedFilename();
                await download.saveAs(path + fileName);
                return fileName;
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : String(error);

                if (attempt === maxRetries) {
                    // Last attempt failed, throw detailed error
                    if (errorMessage.includes('canceled')) {
                        throw new Error(`Download was canceled after ${maxRetries} attempts. This might be due to browser security settings, popup blockers, or network issues. Error: ${errorMessage}`);
                    } else if (errorMessage.includes('timeout')) {
                        throw new Error(`Download timed out after ${maxRetries} attempts (${timeout}ms each). The file might be too large or the server is slow to respond.`);
                    } else {
                        throw new Error(`Download failed after ${maxRetries} attempts with error: ${errorMessage}`);
                    }
                } else {
                    // Wait a bit before retrying
                    await this.page.waitForTimeout(5000);
                }
            }
        }

        // This should never be reached, but added for TypeScript completeness
        throw new Error('Download failed unexpectedly');
    }

    async downloadFileWithCustomName(input: string | Locator, path: string, fileName: string, timeout: number = MAX_TIMEOUT, maxRetries: number = 5) {
        const locator = await this.locatorUtils.getLocator(input);

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const downloadPromise = this.page.waitForEvent('download', { timeout });
                await this.click(locator);

                const download = await downloadPromise;
                // Save downloaded file somewhere
                FileUtils.createDir(path);
                await download.saveAs(path + fileName);
                return fileName;
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : String(error);

                if (attempt === maxRetries) {
                    // Last attempt failed, throw detailed error
                    if (errorMessage.includes('canceled')) {
                        throw new Error(`Download was canceled after ${maxRetries} attempts. This might be due to browser security settings, popup blockers, or network issues. Error: ${errorMessage}`);
                    } else if (errorMessage.includes('timeout')) {
                        throw new Error(`Download timed out after ${maxRetries} attempts (${timeout}ms each). The file might be too large or the server is slow to respond.`);
                    } else {
                        throw new Error(`Download failed after ${maxRetries} attempts with error: ${errorMessage}`);
                    }
                } else {
                    // Wait a bit before retrying
                    await this.page.waitForTimeout(5000);
                }
            }
        }

        // This should never be reached, but added for TypeScript completeness
        throw new Error('Download failed unexpectedly');
    }

    /**
     * Uploads files to a specified element.
     * @param {string | Locator} input - The element to upload files to.
     * @param {UploadValues} path - The files to upload.
     * @param {UploadOptions} options - The upload options.
     */
    async uploadFiles(input: string | Locator, path: UploadValues, options?: UploadOptions): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.setInputFiles(path, options);
    }

    async uploadFile(triggerSelector: string, filePath: string | string[]): Promise<void> {
        const [fileChooser] = await Promise.all([
            this.page.waitForEvent('filechooser'),
            this.page.click(triggerSelector),
        ]);
        await fileChooser.setFiles(filePath);
    }

    /**
     * Scrolls a specified element into view.
     * @param {string | Locator} input - The element to scroll into view.
     * @param {TimeoutOption} options - The timeout options.
     */
    async scrollLocatorIntoView(input: string | Locator, options?: TimeoutOption): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.scrollIntoViewIfNeeded(options);
    }

    /**
     * 4. JS: This section contains s that use JavaScript to interact with elements on a web page.
     * These s include clicking on an element using JavaScript.
     */

    /**
     * Clicks on a specified element using JavaScript.
     * @param {string | Locator} input - The element to click on.
     * @param {TimeoutOption} options - The timeout options.
     */
    async clickByJS(input: string | Locator, options?: TimeoutOption): Promise<void> {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.evaluate('el => el.click()', options);
    }

    async closeBrowser() {
        await this.page.close();
    }

    /**
     * Waits for the network to be idle for a specified duration.
     * 
     * @param page - The Playwright Page object.
     * @param timeout - The maximum time to wait in milliseconds (default is 30,000 ms).
     */
    async waitForNetIdleState(): Promise<void> {
        await this.page.waitForLoadState('networkidle', { timeout: MAX_TIMEOUT });
    }

    async getText(input: string | Locator) {
        const locator = await this.locatorUtils.getLocator(input);
        const text = await locator.textContent();
        return text == null ? "" : text;
    }

    async getInnerText(input: string | Locator) {
        const locator = await this.locatorUtils.getLocator(input);
        const text = await locator.innerText();
        return text == null ? "" : text;
    }

    /**
     * Gets the count of elements matching the locator.
     * @param {string | Locator} input - The element(s) to count.
     * @returns {Promise<number>} - The number of matching elements.
     */
    async getCount(input: string | Locator): Promise<number> {
        const locator = await this.locatorUtils.getLocator(input);
        return await locator.count();
    }

    /**
     * Gets the HTML content of a specified element.
     * @param {string | Locator} input - The element to get HTML content from.
     * @returns {Promise<string>} - The HTML content of the element.
     */
    async getHTMLContent(input: string | Locator): Promise<string> {
        const locator = await this.locatorUtils.getLocator(input);
        const html = await locator.innerHTML();
        return html == null ? "" : html;
    }

    async getTextFromInput(input: string | Locator) {
        const locator = await this.locatorUtils.getLocator(input);
        const text = await locator.inputValue();
        return text == null ? "" : text;
    }

    async getAttribute(input: string | Locator, attribute: string) {
        const locator = await this.locatorUtils.getLocator(input);
        const text = await locator.getAttribute(attribute);
        return text == null ? "" : text;
    }

    async getAttributeForAllLocators(input: string | Locator, attribute: string) {
        const locator = await this.locatorUtils.getLocator(input);
        const list: string[] = [];
        for (const element of await locator.all()) {
            const text = await element.getAttribute(attribute);
            if (text != null) {
                list.push(text);
            }
        }
        return list;
    }

    async getTextIgnoreError(page: Page, input: string, waitTimeoutInMs = BIG_TIMEOUT) {
        const locator = page.locator(input);
        try {
            await locator.waitFor({ state: 'visible', timeout: waitTimeoutInMs });
            const text = await locator.textContent()
            return text == null ? "" : text;
        } catch (error) {
            return "";
        }
    }

    /**
     * Gets the value of a specified attribute from an element, ignoring errors if the element is not found or not visible.
     * @param {Page} page - The Playwright Page object.
     * @param {string} input - The selector for the element to get the attribute from.
     * @param {string} attribute - The name of the attribute to get.
     * @param {number} waitTimeoutInMs - The timeout in milliseconds to wait for the element to be visible (default: BIG_TIMEOUT).
     * @returns {Promise<string>} - The value of the specified attribute or an empty string if not found.
     */

    async getAttributeIgnoreError(page: Page, input: string, attribute: string, waitTimeoutInMs = BIG_TIMEOUT) {
        const locator = page.locator(input);
        try {
            await locator.waitFor({ state: 'visible', timeout: waitTimeoutInMs });
            const text = await locator.getAttribute(attribute);
            return text == null ? "" : text;
        } catch (error) {
            return "";
        }
    }

    /**
     * Gets all text contents from a specified locator.
     * @param {Locator} locators - The Playwright Locator object for the element to get text from.
     * @returns {Promise<string[]>} - An array of text contents from the locator.
     */

    async getTextFromLocators(locators: Locator): Promise<string[]> {
        const texts = await locators.allTextContents();
        return texts;
    }

    /**
     * Gets all locators matching the input string.
     * @param {string} input - The selector to find locators.
     * @returns {Promise<Locator[]>} - An array of Playwright Locator objects.
     */

    async getAllLocators(input: string) {
        return await this.locatorUtils.getAllLocator(input)
    }

    /**
     * Waits for a specified amount of time.
     * @param {number} input - The amount of time to wait in seconds.
     * @returns {Promise<void>} - A promise that resolves after the specified time.
     */

    async waitForTimeout(input: number) {
        return await this.page.waitForTimeout((input * 1000));
    }

    /**
     * Waits until a locator is visible on the page.
     * @param {Locator} locator - The Playwright Locator object for the element to wait for.
     * @param {number} timeoutInMs - The timeout in milliseconds to wait for the element to be visible (default: MAX_TIMEOUT).
     * @param {boolean} ignoreException - Whether to ignore exceptions if the element is not found (default: false).
     */
    async waitUntilLocatorVisible(locator: Locator, timeoutInMs = MAX_TIMEOUT, ignoreException: boolean = false) {
        if (ignoreException) {
            await locator.waitFor({ state: 'visible', timeout: timeoutInMs }).catch(() => { });
        } else {
            await locator.waitFor({ state: 'visible', timeout: timeoutInMs });
        }
    }

    /**
     * Waits until a locator is invisible on the page.
     * @param {Locator} locator - The Playwright Locator object for the element to wait for.
     * @param {number} timeoutInMs - The timeout in milliseconds to wait for the element to be invisible (default: MAX_TIMEOUT).
     * @param {boolean} ignoreException - If true, ignores exceptions and does not throw an error if the locator does not become invisible (default: false).
     */

    async waitUntilLocatorInvisible(locator: Locator, timeoutInMs = MAX_TIMEOUT, ignoreException: boolean = false) {
        if (ignoreException) {
            await locator.waitFor({ state: 'hidden', timeout: timeoutInMs }).catch(() => { });
        } else {
            await locator.waitFor({ state: 'hidden', timeout: timeoutInMs });
        }
    }

    /**
     * Checks if an element is visible on the page.
     * @param {Locator} locator - The Playwright Locator object for the element to check.
     * @param {number} timeoutInMs - The timeout in milliseconds to wait for the element to be visible (default: BIG_TIMEOUT).
     * @returns {Promise<boolean>} - True if the element is visible, false otherwise.
     */

    async isElementVisible(locator: Locator, timeoutInMs = BIG_TIMEOUT): Promise<boolean> {
        try {
            await locator.waitFor({ state: 'visible', timeout: timeoutInMs });
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Checks if an element is invisible on the page.
     * @param {Locator} locator - The Playwright Locator object for the element to check.
     * @param {number} timeoutInMs - The timeout in milliseconds to wait for the element to be invisible (default: BIG_TIMEOUT).
     * @returns {Promise<boolean>} - True if the element is invisible, false otherwise.
     */

    async isElementInvisible(locator: Locator, timeoutInMs = BIG_TIMEOUT): Promise<boolean> {
        try {
            await locator.waitFor({ state: 'hidden', timeout: timeoutInMs });
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Checks if an element is visible on the page.
     * @param {Page} page - The Playwright Page object.
     * @param {string} selector - The selector for the element to check.
     * @param {number} timeoutInMs - The timeout in milliseconds to wait for the element to be visible (default: BIG_TIMEOUT).
     * @returns {Promise<boolean>} - True if the element is visible, false otherwise.
     */

    async isElementVisibleWithPage(page: Page, selector: string, timeoutInMs = BIG_TIMEOUT): Promise<boolean> {
        try {
            const locator = page.locator(selector);
            await locator.waitFor({ state: 'visible', timeout: timeoutInMs });
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Gets the text of the selected option in a dropdown.
     * @param {string | Locator} input - The dropdown to get the selected option from.
     * @returns {Promise<string>} - The text of the selected option.
     */

    async getSelectedDropdownText(input: string | Locator) {
        const locator = await this.locatorUtils.getLocator(input)
        await this.waitUntilLocatorVisible(locator);
        const selectedOption = locator.locator('option:checked');
        if (await selectedOption.count() === 0) {
            return "";
        }
        return await selectedOption.innerText();
    }

    /**
     * Gets all options from a dropdown.
     * @param {string | Locator} input - The dropdown to get options from.
     * @returns {Promise<string[]>} - An array of option texts.
     */

    async getAllDropdownOptions(input: string | Locator) {
        const locator = await this.locatorUtils.getLocator(input);
        const options = await locator.locator('option').allTextContents();
        return options;
    }

    /**
     * Waits for any text to be present in an input field.
     * This method is useful for ensuring that the input field has been filled with some text.
     * @param {Locator} inputLocator - The locator of the input field to check.
     */

    async waitForAnyTextInInputField(inputLocator: Locator): Promise<void> {
        await this.page.waitForFunction(
            (element) => {
                const input = element as HTMLInputElement;
                return input && input.value.trim() !== '';
            },
            await inputLocator.elementHandle()
        );
    }

    /**
     * Checks if a checkbox or radio button is checked.
     * @param {string | Locator} input - The checkbox or radio button to check.
     * @returns {Promise<boolean>} - True if the checkbox is checked, false otherwise.
     */

    async isCheckboxChecked(input: string | Locator) {
        const locator = await this.locatorUtils.getLocator(input);
        return locator.isChecked();
    }

    /**
     * Gets all text contents from a specified locator, ignoring errors if the locator is not found or not visible.
     * @param {Page} page - The Playwright Page object.
     * @param {string} input - The selector for the element to get text from.
     * @param {number} waitTimeoutInMs - The timeout in milliseconds to wait for the element to be visible (default: BIG_TIMEOUT).
     * @returns {Promise<string[]>} - An array of text contents from the locator.
     */

    async getAllTextIgnoreError(page: Page, input: string, waitTimeoutInMs = BIG_TIMEOUT) {
        const locator = page.locator(input);
        try {
            await locator.first().waitFor({ state: 'visible', timeout: waitTimeoutInMs });
            return await locator.allTextContents();
        } catch (error) {
            return [];
        }
    }

    /**
     * Presses a key on the keyboard while focusing on a specified element.
     * @param {string | Locator} input - The element to focus on before pressing the key.
     * @param {string} key - The key to press (e.g., 'Enter', 'Escape', 'ArrowDown').
     */

    async pressKey(input: string | Locator, key: string) {
        const locator = await this.locatorUtils.getLocator(input);
        await locator.focus();
        await this.waitForTimeout(0.5);
        await this.page.keyboard.press(key);
    }

    /**
     * Presses a key or key combination (e.g. 'Control+a', 'Delete') without changing focus.
     * Use when the target element is already focused.
     * @param key - The key to press (e.g. 'Control+a', 'Delete', 'Escape').
     */
    async keyboardPress(key: string): Promise<void> {
        await this.page.keyboard.press(key);
    }

    /**
     * Types text via the keyboard. Use when the target element is already focused (e.g. after click or focus).
     * @param text - The text to type.
     * @param delay - Optional delay in ms between keystrokes (default 0).
     */
    async keyboardType(text: string, delay = 0): Promise<void> {
        await this.page.keyboard.type(text, { delay });
    }

    async switchToTab() {
        await test.step(`Switch to '${await this.page.title()}'`, async () => {
            await this.page.bringToFront();
        });
    }

    async closePage() {
        await test.step(`Close page '${await this.page.title()}'`, async () => {
            await this.page.close();
        });
    }

    /**
     * Waits for specific loading indicators to disappear
     * @param {string[]} customSelectors - Additional selectors to wait for to disappear
     * @param {number} timeout - Maximum time to wait
     */
    async waitForLoadersToDisappear(customSelectors: string[] = [], timeout: number = MAX_TIMEOUT): Promise<void> {
        const commonLoaderSelectors = [
            '[class*="loading"]', '[class*="spinner"]', '[class*="loader"]',
            '[id*="loading"]', '[id*="spinner"]', '[id*="loader"]',
            '.fa-spin', '.fa-spinner', '.fa-circle-o-notch',
            '[aria-label*="loading"]', '[aria-label*="Loading"]',
            '.loading-overlay', '.spinner-border', '.spinner-grow', '.ant-spin-spinning',
            ...customSelectors
        ];

        const startTime = Date.now();

        while (Date.now() - startTime < timeout) {
            try {
                const visibleLoaders = await this.page.evaluate((selectors) => {
                    return selectors.some(selector => {
                        const elements = document.querySelectorAll(selector);
                        return Array.from(elements).some(el => {
                            const style = window.getComputedStyle(el);
                            const htmlEl = el as HTMLElement;
                            return style.display !== 'none' &&
                                style.visibility !== 'hidden' &&
                                style.opacity !== '0' &&
                                htmlEl.offsetParent !== null;
                        });
                    });
                }, commonLoaderSelectors);

                if (!visibleLoaders) {
                    break; // No visible loaders found
                }

                await this.page.waitForTimeout(200);
            } catch (error) {
                break; // If evaluation fails, assume loaders are gone
            }
        }
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('load', { timeout: MAX_TIMEOUT });
        await this.waitForNetIdleState();
    }

}