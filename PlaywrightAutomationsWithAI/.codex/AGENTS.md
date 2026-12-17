# DealDesk Automation – Codebase Reference

> **Purpose:** This is the single source of truth for AI-assisted test development. Read this file completely before generating any code.

---

## ⚠️ CRITICAL RULES FOR AI TEST DEVELOPMENT

### 1. LOCATORS MUST BE VERIFIED MANUALLY FIRST
- **NEVER guess or fabricate locators.** Every locator used in a PageConstant file MUST come from actually inspecting the running application.
- Before generating any new PageConstant, you (or the developer) MUST:
  1. Open the application in a browser (headed mode: `npx playwright test --headed`)
  2. Use DevTools (F12 → Elements tab) to inspect each element
  3. Copy the actual `id`, `data-testid`, `name`, `role`, `aria-label`, or CSS selector from the DOM
  4. Only then write the locator in the PageConstant file
- **If you do not have the actual DOM available, ask the developer to provide locators or run `npx playwright codegen <url>` to capture them.**
- **Do NOT create page constants before visiting the page.** Never create placeholder locators. Only create locators after actually visiting and inspecting that page.

### 2. DO NOT USE HARDCODED / BRITTLE LOCATORS
- ❌ Never use: `div > div > div:nth-child(3) > span` (structural/positional)
- ❌ Never use: `div.css-1a2b3c` (auto-generated class names)
- ❌ Avoid XPath unless no better option exists
- ✅ Prefer: `page.getByRole('button', { name: 'Save' })`
- ✅ Prefer: `page.locator('input#login_email')`
- ✅ Prefer: `page.locator('[data-testid="submit-btn"]')`

### 3. TESTS MUST BE INDEPENDENT
- **Every test MUST be self-contained and independent.** Do NOT create test cases that depend on each other.
- Each test should set up its own preconditions, execute its own scenario, and clean up after itself.
- Never rely on data or state created by another test case.
- Tests should be able to run in any order without affecting each other's outcomes.
- Example: If Test A creates a user and Test B edits that user, Test B should create its own user or use existing test data — NOT depend on Test A running first.

### 4. PAGE OBJECT ACTIONS MUST BE SINGLE-PURPOSE
- **Each action method should do ONE thing only.** Keep it simple and direct.
- ✅ Correct: Action method with single line inside `test.step()`:
  ```typescript
  async clickOnSubmit() {
      await test.step("Click on submit button", async () => {
          await this.click(this.featurePageConstant.SUBMIT_BUTTON());
      });
  }
  ```
- ❌ Wrong: Do NOT assign locator to a variable before using it:
  ```typescript
  // DON'T DO THIS
  async clickOnSubmit() {
      await test.step("Click on submit button", async () => {
          const locator = this.featurePageConstant.SUBMIT_BUTTON();  // ❌ Unnecessary variable
          await this.click(locator);
      });
  }
  ```
- The action method should directly call the utility method with the locator — no intermediate variables.

### 5. NAVIGATE THROUGH UI, NOT DIRECT URLS
- **Do NOT create functions that navigate directly to a specific page via URL.**
- Instead, create functions that navigate through the application by clicking on links, buttons, and menu items.
- This ensures tests reflect real user behavior and catches navigation-related bugs.
- ✅ Correct: Navigate via UI elements
  ```typescript
  async navigateToUserManagement() {
      await test.step("Navigate to User Management", async () => {
          await this.click(this.featurePageConstant.ADMIN_MENU());
          await this.click(this.featurePageConstant.USER_MANAGEMENT_LINK());
      });
  }
  ```
- ❌ Wrong: Direct URL navigation (except for login page)
  ```typescript
  // DON'T DO THIS (except for login/entry point)
  async navigateToUserManagement() {
      await this.gotoURL('/admin/user-management');  // ❌ Direct URL
  }
  ```

### 6. AVOID KEYBOARD KEY PRESS EVENTS
- **Do NOT use keyboard key press events.** Use UI elements instead.
- This applies even when the test case description mentions pressing a keyboard key.
- ❌ Don't use: `await page.keyboard.press('Enter')` or `await this.pressKey(input, 'Enter')`
- ✅ Use instead: Click the submit button, click the search button, etc.
- Example: Instead of pressing Enter to submit a form, click the Submit button.

### 7. OPTIMIZE CODE — NO UNNECESSARY STEPS
- **Write minimal, clean, and optimized code.** Avoid unnecessary steps or functions.
- Every line of code should have a clear purpose.
- Remove redundant waits, unnecessary variable assignments, and duplicate code.
- Don't create helper functions that are only used once — inline the action instead.
- Don't add extra verification steps that don't add value to the test objective.
- Keep PageObject methods focused — don't combine unrelated actions.

### 8. LOCATOR PRIORITY ORDER (highest to lowest)
1. `data-testid` attributes → `page.locator('[data-testid="..."]')`
2. `id` attributes → `page.locator('#elementId')` or `page.locator('input#elementId')`
3. `getByRole()` → `page.getByRole('button', { name: 'Log In' })`
4. `name` attributes → `page.locator('[name="email"]')`
5. `aria-label` → `page.getByLabel('Email')`
6. `placeholder` → `page.getByPlaceholder('Enter email')`
7. Text content → `page.getByText('Submit')` (for links/labels only)
8. CSS selectors (stable classes only) → `page.locator('div.ant-notification-notice-title')`
9. XPath → Only when absolutely no alternative exists

---

## Overview

| Property | Value |
|----------|-------|
| Framework | Playwright v1.58+ with TypeScript |
| Pattern | Page Object Model (POM) — **NOT Screenplay** |
| UI Library | Ant Design (antd) — locators often use `ant-*` class prefixes |
| Browser | Chromium (single project) |
| Viewport | 1920×1080 |
| Test Timeout | 180,000 ms (3 minutes) |
| Action Timeout | 30,000 ms |
| Expect Timeout | 30,000 ms |
| Navigation Timeout | 30,000 ms |
| Workers | 1 (sequential execution) |
| Reporting | Allure + Playwright HTML |
| Path aliases | `@utils/*`, `@page-objects/*`, `@page-constants/*`, `@test-data/*` |

---

## Directory Structure

```
automation-dealdesk/
├── page-constants/                # Locator definitions (separated by feature)
│   ├── CommonPageConstant.ts      # Shared locators (toasts, notifications)
│   ├── login/
│   │   └── LoginPageConstants.ts
│   ├── forgotPassword/
│   │   └── ForgetPasswordPageContant.ts
│   ├── properties/
│   │   └── PropertiesPageConstant.ts
│   ├── admin-login/               # (empty — ready for future use)
│   └── admin-profile/             # (empty — ready for future use)
├── page-objects/                  # Page Object Model classes (by feature)
│   ├── CommonPageObject.ts        # Shared actions (toast verification)
│   ├── login/
│   │   └── LoginPageObject.ts
│   ├── forgotPassword/
│   │   └── ForgetPasswordPageObject.ts
│   ├── properties/
│   │   └── PropertiesPageObject.ts
│   ├── admin-login/               # (empty — ready for future use)
│   └── admin-profile/             # (empty — ready for future use)
├── tests/                         # Test spec files (by feature)
│   ├── login/
│   │   └── login.spec.ts
│   └── forgotPassword/
│       └── forgotPassword.spec.ts
├── test-data/                     # JSON fixture data
│   └── auth/
│       ├── login-data.json
│       └── forgotPassword-data.json
├── utils/                         # Shared utility modules
│   ├── action-utils.ts            # Base class — all PageObjects extend this
│   ├── locator-utils.ts           # Locator resolution (string → Locator)
│   ├── page-utils.ts              # Multi-tab/page switching
│   ├── table-utils.ts             # Table data extraction, sorting, row actions
│   ├── timeout-constants.ts       # Named timeout values
│   ├── environment-constants.ts   # Env-specific credentials (ENVCONSTANTS)
│   ├── optional-parameter-types.ts # TypeScript types for action options
│   ├── fake-data-utils.ts         # Faker.js wrapper for test data generation
│   ├── date-utils.ts              # Date formatting, timezone handling
│   ├── string-utils.ts            # Random text, emails, phone numbers
│   ├── number-utils.ts            # Random numbers, phone/zip formatting
│   ├── file-utils.ts              # File I/O, ZIP, PDF, image comparison
│   ├── csv-utils.ts               # CSV file reading with custom options
│   ├── excel-utils.ts             # Excel (.xlsx) reading with ExcelJS
│   ├── video-utils.ts             # Video duration, comparison
│   ├── network-monitor.ts         # (empty — ready for future use)
│   ├── element-load-timer-utils.ts # Performance measurement
│   └── test-cleanup-utils.ts      # Safe page/context cleanup for afterEach
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript config (with path aliases)
├── eslint.config.cjs              # ESLint flat config
├── .env.example                   # Environment variable template
└── .env                           # Active environment variables (gitignored)
```

---

## Environment Configuration

**`.env` file structure (copy from `.env.example`):**
```
ENVIRONMENT=dev                   # dev | stage | prod

DEV_BASE_URL=https://...
STAGE_BASE_URL=https://...
PROD_BASE_URL=https://...

DEV_USER_EMAIL=user@example.com
DEV_USER_PASSWORD=Password@123
DEV_USER_NAME=User Name

STAGE_USER_EMAIL=...
STAGE_USER_PASSWORD=...
STAGE_USER_NAME=...
```

**Accessing credentials in tests:**
```typescript
import { ENVCONSTANTS } from '@utils/environment-constants';

const email = ENVCONSTANTS.LOGIN_EMAIL;       // Auto-resolved per ENVIRONMENT
const password = ENVCONSTANTS.LOGIN_PASSWORD;
const username = ENVCONSTANTS.LOGIN_USERNAME;
```

---

## Coding Rules & Guidelines

### Architecture: 3-Layer Pattern

Every feature MUST follow this 3-layer separation:

```
PageConstant  →  defines WHERE (locators)
PageObject    →  defines WHAT (actions + assertions)
Spec file     →  defines WHY (test scenarios)
```

### Layer 1: Page Constants

**Location:** `page-constants/{feature}/{Feature}PageConstant.ts`

**Rules:**
- One class per page/feature
- Class takes `Page` in constructor
- ALL locators are **arrow-function properties** (lazy evaluation — creates fresh locator each call)
- Naming: `UPPER_SNAKE_CASE` ending with element type suffix (`_INPUT`, `_BUTTON`, `_LINK`, `_TEXT`, `_DROPDOWN`, `_CHECKBOX`, `_TABLE`, etc.)
- Parametric locators are regular arrow functions with arguments
- NO actions, NO assertions — locators only

```typescript
import { Page } from "@playwright/test";

export class FeaturePageConstant {

    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Static locators (arrow-function properties)
    EMAIL_INPUT = () => this.page.locator('input#login_email');
    PASSWORD_INPUT = () => this.page.locator('input#login_password');
    LOGIN_BUTTON = () => this.page.getByRole('button', { name: 'Log In' });
    FORGOT_PASSWORD_LINK = () => this.page.getByRole('link', { name: 'Forgot Password?' });
    EMAIL_INPUT_ERROR_MESSAGE = () => this.page.locator('div#email_help div');
    LOGO = () => this.page.locator('img[src*="appLogo.svg"]');

    // Parametric locators (for dynamic content)
    ROW_BY_NAME = (name: string) => this.page.locator(`//tr[contains(.,'${name}')]`);
    TAB_BY_LABEL = (label: string) => this.page.getByRole('tab', { name: label });
}
```

### Layer 2: Page Objects

**Location:** `page-objects/{feature}/{Feature}PageObject.ts`

**Rules:**
- Extends `ActionUtils` (provides click, fill, getText, etc.)
- Constructor takes `Page` and `BrowserContext`
- Instantiates its own PageConstant and CommonPageObject
- Every action method wraps in `test.step()` for Allure reporting
- Click methods: `clickOn{ElementName}()` format (`clickOnLogin()`, `clickOnSaveButton()`, `clickOnForgotPasswordLink()`)
- Input methods: `enter{FieldName}()` format (`enterEmail()`, `enterPassword()`)
- Other action methods: verb-first naming (`selectDateFilter()`, `openLoginPage()`)
- Assertion methods (with parameter): `verify{Element}ShouldBe(expected)` — e.g. `verifyEmailInputErrorMessageShouldBe("Email is required.")`, `verifyUsernameShouldBe("John")`
- Assertion methods (no parameter): `verify{Element/Behavior}IsVisible()` / `IsDisplayed()` / `IsEnabled()` / `IsDisabled()` / `IsMasked()` — e.g. `verifyLoginButtonIsVisible()`, `verifyContactCreateSuccessMessageIsDisplayed()`, `verifyPasswordFieldIsMasked()`, `verifyRedirectedToPropertiesPage()`
- Workflow methods: combine multiple actions (`login`, `createNewRecord`)
- Workflow methods that navigate to a new page MUST return the new PageObject instance
- Use `this.fill()`, `this.click()`, etc. from ActionUtils — NOT raw `locator.click()`
- Use `expect.soft()` for assertions that should not abort the entire test

```typescript
import test, { BrowserContext, expect, Page } from "@playwright/test";
import { FeaturePageConstant } from "../../page-constants/feature/FeaturePageConstant";
import { ActionUtils } from "../../utils/action-utils";
import { CommonPageObject } from "@page-objects/CommonPageObject";

export class FeaturePageObject extends ActionUtils {

    page: Page;
    context: BrowserContext;
    featurePageConstant: FeaturePageConstant;
    commonPage: CommonPageObject;

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.page = page;
        this.context = context;
        this.featurePageConstant = new FeaturePageConstant(page);
        this.commonPage = new CommonPageObject(page, context);
    }

    // --- ACTION METHODS (always wrap in test.step) ---

    /**
     * Enters the email into the email input field.
     * @param email - Email address to enter.
     */
    async enterEmail(email: string) {
        await test.step(`Enter email: ${email}`, async () => {
            await this.fill(this.featurePageConstant.EMAIL_INPUT(), email);
        });
    }

    /**
     * Clicks the submit button.
     */
    async clickOnSubmit() {
        await test.step("Click on submit button", async () => {
            await this.click(this.featurePageConstant.SUBMIT_BUTTON());
        });
    }

    /**
     * Clicks the forgot password link.
     */
    async clickOnForgotPasswordLink() {
        await test.step("Click on forgot password link", async () => {
            await this.click(this.featurePageConstant.FORGOT_PASSWORD_LINK());
        });
    }

    // --- WORKFLOW METHODS (combine actions, return new page objects on navigation) ---

    /**
     * Performs login using the provided email and password.
     * @param email - Email address to use for login.
     * @param password - Password to use for login.
     */
    async login(email: string, password: string) {
        return await test.step(`Login with ${email}`, async () => {
            await this.enterEmail(email);
            await this.enterPassword(password);
            await this.clickOnLogin();
            return new NextPageObject(this.page, this.context);
        });
    }

    // --- ASSERTION METHODS (specific and descriptive naming) ---

    /**
     * Verifies the email input error message matches expected text.
     * @param expectedMessage - Expected email validation message.
     */
    async verifyEmailInputErrorMessageShouldBe(expectedMessage: string) {
        await expect.soft(
            this.featurePageConstant.EMAIL_INPUT_ERROR_MESSAGE(),
            `Verify email input error message should be: "${expectedMessage}"`
        ).toHaveText(expectedMessage);
    }

    /**
     * Verifies the login button is visible on the page.
     */
    async verifyLoginButtonIsVisible() {
        await expect.soft(
            this.featurePageConstant.LOGIN_BUTTON(),
            'Verify login button is visible'
        ).toBeVisible();
    }

    /**
     * Verifies the login button is disabled.
     */
    async verifyLoginButtonIsDisabled() {
        await expect.soft(
            this.featurePageConstant.LOGIN_BUTTON(),
            'Verify login button is disabled'
        ).toBeDisabled();
    }

    /**
     * Verifies the user is redirected to the properties page after login.
     */
    async verifyRedirectedToPropertiesPage() {
        await expect.soft(this.page, 'Verify URL contains "properties" after login').toHaveURL(/properties/);
    }
}
```

### Layer 3: Test Spec Files

**Location:** `tests/{feature}/{feature-name}.spec.ts`

**Rules:**
- Import PageObjects, test data, allure, and ENVCONSTANTS
- Use `test.describe()` to group related tests
- Use `test.beforeEach()` for common setup (navigation, login)
- Every test MUST have:
  - `{ tag: ['@feature-name', '@regression'] }` — at minimum
  - `await allure.owner("Name")` — test author
  - `await allure.feature("Feature Name")` — feature category
  - `await allure.description("...")` — what the test validates
- **Every test MUST have at least one assertion** — a test without assertion is invalid
- **Each input field assertion must be a separate PageObject function** — do NOT group multiple input field assertions into one function. Each field gets its own `verify...ShouldBe()` or `verify...IsVisible()` method. Exception: table data validation can group multiple column checks into one function since tables have many columns to validate together.
- **Add comments to group actions** inside tests (e.g., `// Login`, `// Navigate to feature`, `// Verify`)
- Instantiate PageObjects inside each test (NOT as shared `let` variables)
- Use `test.afterEach()` to close page and context
- Test data comes from JSON files in `test-data/`, NOT hardcoded in spec

```typescript
import { test } from "@playwright/test";
import * as allure from "allure-js-commons";
import { LoginPageObject } from "../../page-objects/login/LoginPageObject";
import loginTestData from "../../test-data/auth/LoginTest_Data.json";
import { ENVCONSTANTS } from "@utils/environment-constants";

const validEmail = ENVCONSTANTS.LOGIN_EMAIL;
const validPassword = ENVCONSTANTS.LOGIN_PASSWORD;

test.describe("Login Tests", () => {

    test.beforeEach(async ({ page, context }) => {
        const loginPage = new LoginPageObject(page, context);
        await loginPage.openLoginPage();
    });

    test("Verify login with valid registered email and correct password",
        { tag: ['@login', '@regression', '@sanity'] },
        async ({ page, context }) => {
            await allure.owner("Developer Name");
            await allure.feature("Login");
            await allure.description("Verify login with valid registered email and correct password");

            // Login with valid credentials
            const loginPage = new LoginPageObject(page, context);
            const propertiesPage = await loginPage.login(validEmail, validPassword);

            // Verify successful login
            await propertiesPage.verifyRedirectedToPropertiesPage();
        }
    );

    test("Verify login attempt with unregistered email",
        { tag: ['@login', '@regression'] },
        async ({ page, context }) => {
            await allure.owner("Developer Name");
            await allure.feature("Login");
            await allure.description("Validate login attempt with unregistered email");

            // Attempt login with unregistered email
            const loginPage = new LoginPageObject(page, context);
            const testData = loginTestData.VerifyLoginAttemptWithUnregisteredEmail;
            await loginPage.login(testData.email, validPassword);

            // Verify error toast message
            await loginPage.verifyToastErrorMessageShouldBe(testData.expectedError);
        }
    );

    test("Verify login with both fields empty",
        { tag: ['@login', '@regression'] },
        async ({ page, context }) => {
            await allure.owner("Developer Name");
            await allure.feature("Login");
            await allure.description("Validate login with both fields empty");

            // Submit login form without entering any data
            const loginPage = new LoginPageObject(page, context);
            const testData = loginTestData.VerifyLoginWithBothFieldsEmpty;
            await loginPage.clickOnLogin();

            // Verify validation error messages
            await loginPage.verifyEmailInputErrorMessageShouldBe(testData.expectedEmailError);
        }
    );

    test.afterEach(async ({ page, context }) => {
        await page.close();
        await context.close();
    });
});
```

---

## ActionUtils — Available Methods Reference

All PageObjects extend `ActionUtils`. Use these instead of raw Playwright methods:

### Navigation
| Method | Description |
|--------|-------------|
| `gotoURL(path, options?)` | Navigate to URL, waits for page load |
| `gotoAndWait(path, options?, timeout?)` | Navigate + wait for network idle |
| `reloadPage(options?)` | Reload current page |
| `goBack(options?)` | Browser back |
| `waitForPageLoad(timeout?)` | Wait for load + networkidle + domcontentloaded |
| `waitForPageLoadState(options?)` | Wait for specific load state |
| `waitForUrl(url)` | Wait for URL match |

### Click Actions
| Method | Description |
|--------|-------------|
| `click(input, options?)` | Scroll into view + click |
| `clickAndNavigate(input, options?)` | Click + wait for frame navigation |
| `clickAndWait(input, options?, timeout?)` | Click + wait for page load |
| `clickByJS(input, options?)` | JavaScript-based click |
| `doubleClick(input, options?)` | Double-click |

### Input Actions
| Method | Description |
|--------|-------------|
| `fill(input, value, options?)` | Clear + fill input (preferred for form fields) |
| `fillWithDelay(input, value, delay)` | Type with keystroke delay |
| `fillAndEnter(input, value, options?)` | Fill + press Enter |
| `clear(input, options?)` | Clear input field |
| `pressKey(input, key)` | Focus + press keyboard key |

### Dropdown / Select
| Method | Description |
|--------|-------------|
| `selectByValue(input, value, options?)` | Select by option value |
| `selectByText(input, text, options?)` | Select by visible text |
| `selectByTextContains(input, text, options?)` | Select by partial text match |
| `selectByIndex(input, index, options?)` | Select by index |
| `selectByTextFromDynamicDropdown(input, option, text, wait?)` | For async/search dropdowns |

### Checkbox / Radio
| Method | Description |
|--------|-------------|
| `check(input, options?)` | Check a checkbox |
| `uncheck(input, options?)` | Uncheck a checkbox |
| `isCheckboxChecked(input)` | Returns boolean |

### Get Data
| Method | Description |
|--------|-------------|
| `getText(input, waitForLocator?)` | Get text content |
| `getTextFromInput(input)` | Get input field value |
| `getAttribute(input, attribute)` | Get HTML attribute value |
| `getTextFromLocators(locators)` | Get all text from multiple elements |
| `getSelectedDropdownText(input)` | Get selected option text |
| `getAllDropdownOptions(input)` | Get all option texts |

### Wait / Visibility
| Method | Description |
|--------|-------------|
| `waitForTimeout(seconds)` | Wait N seconds (use sparingly) |
| `waitUntilLocatorVisible(locator, timeout?, ignoreException?)` | Wait for element visible |
| `waitUntilLocatorInvisible(locator, timeout?, ignoreException?)` | Wait for element hidden |
| `isElementVisible(locator, timeout?)` | Returns boolean |
| `isElementInvisible(locator, timeout?)` | Returns boolean |
| `waitForAnyTextInInputField(inputLocator)` | Wait for input to have value |

### File Operations
| Method | Description |
|--------|-------------|
| `downloadFile(input, path, timeout?, maxRetries?)` | Download with retry |
| `uploadFiles(input, path, options?)` | Upload via setInputFiles |
| `uploadFile(triggerSelector, filePath)` | Upload via file chooser dialog |

### Other
| Method | Description |
|--------|-------------|
| `hover(input, options?)` | Hover over element |
| `focus(input, options?)` | Focus element |
| `dragAndDrop(source, dest, options?)` | Drag and drop |
| `scrollLocatorIntoView(input, options?)` | Scroll element into viewport |
| `acceptAlert(input, promptText?)` | Accept dialog |
| `dismissAlert(input)` | Dismiss dialog |

---

## Timeout Constants

Import from `@utils/timeout-constants`:

```typescript
INSTANT_TIMEOUT  = 1,000 ms    // 1 second — instant checks
SMALL_TIMEOUT    = 5,000 ms    // 5 seconds — quick waits
STANDARD_TIMEOUT = 10,000 ms   // 10 seconds — standard operations
BIG_TIMEOUT      = 15,000 ms   // 15 seconds — slower operations
MAX_TIMEOUT      = 30,000 ms   // 30 seconds — maximum wait
EXPECT_TIMEOUT   = 30,000 ms   // 30 seconds — assertion timeout
ACTION_TIMEOUT   = 30,000 ms   // 30 seconds — action timeout
NAVIGATION_TIMEOUT = 30,000 ms // 30 seconds — navigation timeout
TEST_TIMEOUT     = 180,000 ms  // 3 minutes — per-test timeout
```

---

## Utility Modules Reference

### FakeDataUtils (`@utils/fake-data-utils.ts`)
All methods are static. Uses Faker.js.
```typescript
FakeDataUtils.getFirstName()          // "John"
FakeDataUtils.getLastName()           // "Smith"
FakeDataUtils.getFullName()           // "John Smith"
FakeDataUtils.getEmail()              // "john.smith@test.com"
FakeDataUtils.getEmailWithName()      // { firstName, lastName, email }
FakeDataUtils.getStreetAddress()      // "123 MAIN ST"
FakeDataUtils.getCity()               // "NEW YORK"
FakeDataUtils.getState()              // "NY"
FakeDataUtils.getZipCode()            // "10001"
FakeDataUtils.getFullAddress()        // { street, city, state, zipCode }
FakeDataUtils.getMobileNumber()       // "555-123-4567"
FakeDataUtils.getFaxNumber()          // "5551234567"
FakeDataUtils.getNumeric(length)      // "12345" (no leading zeros)
FakeDataUtils.getAlphaNumeric(length) // "aB3xZ9"
FakeDataUtils.generateNote(length)    // Random sentence
```

### DateUtils (`@utils/date-utils.ts`)
```typescript
getTodayDate('MM/dd/yyyy', 'America/New_York')
getFutureDate('MM/dd/yyyy', 5)      // 5 days from today
getPastDate('MM/dd/yyyy', 3)        // 3 days ago
formatDate(date, 'MM/dd/yyyy')
convertDate('25/12/2024')           // "Dec 25, 2024"
isFutureDate(dateString)            // boolean
```

### StringUtils (`@utils/string-utils.ts`)
```typescript
generateRandomEmail()                // "AUTZ1A2B3C@GMAIL.COM"
generateRandomAddress()              // "AB12C BASE LANE"
generatesRandomPhoneNumber()         // "5551234567"
generatesRandomAutomationText()      // "AUTO_ABCDEF123456"
generateTextOfLength(100)            // Lorem text of exact length
getRandomPartOfText(text, length)    // Random substring
```

### NumberUtils (`@utils/number-utils.ts`)
```typescript
getRandomNumber(1, 100)              // Random integer in range
generateRandomNumber(5)              // 5-digit random number
formatNumberWithCommas(1234.56)      // "1,234.56"
formatPhoneNumber('5551234567')      // "(555) 123-4567"
generateUSPhoneNumber()              // "555-123-4567"
generateUSZipCode()                  // "07302"
```

### FileUtils (`@utils/file-utils.ts`)
```typescript
isFileExists(path)                   // boolean
isDirExists(path)                    // boolean
createDir(path)                      // Create directory recursively
deleteFile(path)                     // Delete single file
getFileContent(path)                 // Read file as string
getAllFileNamesFromDir(path)          // string[]
unzipFile(zipPath, outputDir)        // Extract ZIP
readPdfText(pdfPath)                 // Extract PDF text
compareImages(path1, path2, threshold) // Pixel-level image comparison
downloadFileFromURL(url, path)       // Download from URL
expectThatFileShouldExist(path)      // Assertion helper
```

### TableUtils (`@utils/table-utils.ts`)
Extends ActionUtils. Operates on a table locator.
```typescript
const table = new TableUtils(page, page.locator('table.ant-table'));
await table.getTableHeaders()                     // string[]
await table.getTableData(skipFirst?, skipLast?)    // Record<string, string>[]
await table.getFirstRow()                          // Record<string, string>
await table.selectCheckbox(columnValue)            // Check row checkbox
await table.clickAction(columnValue, 'edit')       // Click row action button
await table.sortByColumn('Name', 'asc')            // Sort table column
```

### CSVUtils (`@utils/csv-utils.ts`)
```typescript
readCSVFile(filePath, { headerRow: 1, dataStartRow: 2, delimiter: ',' })
```

### ExcelUtils (`@utils/excel-utils.ts`)
```typescript
await readExcelFile(filePath)                      // any[][] (raw rows)
await readExcelAsObjects(filePath)                 // Record<string, any>[]
await readExcelRowsFromIndex(filePath, startRow)   // Record<string, any>[]
```

### PageUtils (`@utils/page-utils.ts`)
```typescript
const pageUtils = new PageUtils(page, context);
await pageUtils.switchPage(2)                      // Switch to 2nd tab (1-based)
await pageUtils.switchToNewPage()                  // Switch to latest tab
await pageUtils.switchToDefaultPage()              // Switch to first tab
await pageUtils.closePage(2)                       // Close 2nd tab
```

### TestCleanupUtils (`@utils/test-cleanup-utils.ts`)
```typescript
import { safeCleanup } from '@utils/test-cleanup-utils';
// Use in afterEach for tests with downloads/file operations
test.afterEach(async ({ page, context }) => await safeCleanup(page, context));
```

---

## Test Data

**Location:** `test-data/{feature-area}/{Feature}Test_Data.json`

**Rules:**
- All test data lives in JSON files — NEVER hardcode in spec files
- **One test data file per spec file** — e.g., `login.spec.ts` → `LoginTest_Data.json`
- **Each test case gets its own object key** — key name is the test case name in PascalCase (spaces removed)
  - Test name: `"Verify login with valid registered email and correct password"`
  - Key: `"VerifyLoginWithValidRegisteredEmailAndCorrectPassword"`
- Each test object contains only the data that test needs (inputs, expected messages, etc.)
- Group by feature area folder (e.g., `test-data/auth/LoginTest_Data.json`)

**Example (`test-data/auth/LoginTest_Data.json`):**
```json
{
  "VerifyLoginWithValidRegisteredEmailAndCorrectPassword": {
    "email": "valid@example.com",
    "password": "ValidPass@123"
  },
  "VerifyLoginAttemptWithUnregisteredEmail": {
    "email": "nonexistent@example.com",
    "expectedError": "Invalid credentials"
  },
  "VerifyLoginWithBothFieldsEmpty": {
    "expectedEmailError": "Email is required.",
    "expectedPasswordError": "Password is required."
  },
  "VerifyInvalidEmailFormatValidation": {
    "email": "userdomain.com",
    "expectedError": "Please enter valid email"
  },
  "VerifyMaxLengthEmailInputValidation": {
    "email": "aaaaaaa...@example.com",
    "expectedError": "Invalid credentials"
  }
}
```

---

## Test Tags

| Tag | Purpose | When to use |
|-----|---------|-------------|
| `@regression` | Full regression suite | Every test |
| `@sanity` | Sanity/smoke checks | Critical-path tests only |
| `@{feature}` | Feature tag (e.g., `@login`, `@forgot-password`) | Every test |
| `@navigation` | Navigation/routing tests | URL redirect tests |
| `@ui` | UI/UX visual tests | Font, color, layout tests |
| `@accessibility` | Accessibility tests | Keyboard nav, ARIA tests |
| `@edge` | Edge case tests | Boundary/limit tests |
| `@security` | Security-related tests | Token, session tests |

---

## Commands

| Action | Command |
|--------|---------|
| Run all tests | `npx playwright test` |
| Run specific file | `npx playwright test tests/login/login.spec.ts` |
| Run by tag | `npx playwright test --grep @regression` |
| Run headed | `npx playwright test --headed` |
| Debug mode | `npx playwright test --debug` |
| Codegen (capture locators) | `npx playwright codegen <url>` |
| View HTML report | `npx playwright show-report` |
| Allure report | `npm run allure:serve` |
| Lint | `npm run lint` |

---

## Locator Strategy — Detailed Guide

### For Ant Design (antd) Components

This application uses Ant Design. Common patterns:

| Component | Locator Strategy |
|-----------|-----------------|
| Input fields | `page.locator('input#fieldId')` — antd inputs have `id` from Form.Item `name` |
| Buttons | `page.getByRole('button', { name: 'Button Text' })` |
| Links | `page.getByRole('link', { name: 'Link Text' })` |
| Notifications | `page.locator('div.ant-notification-notice-title')` |
| Modals | `page.locator('div.ant-modal-root')` then drill down |
| Dropdowns | `page.locator("span[aria-label='down']")` for trigger |
| Tables | `page.locator('table.ant-table-content')` or similar |
| Form errors | `page.locator('div#fieldName_help div')` — antd validation messages |
| Avatars | `page.locator("span[contains(@class,'ant-avatar')]")` |

### Dynamic / Parametric Locators

When elements depend on runtime data, use functions with parameters:

```typescript
// In PageConstant
ROW_BY_TEXT = (text: string) => this.page.locator(`tr:has-text("${text}")`);
MENU_ITEM = (name: string) => this.page.getByRole('menuitem', { name });
TAB = (label: string) => this.page.getByRole('tab', { name: label });
CELL_IN_ROW = (rowText: string, colIndex: number) =>
    this.page.locator(`tr:has-text("${rowText}") td`).nth(colIndex);
```

### How to Capture Locators

1. **Playwright Codegen (recommended):**
   ```bash
   npx playwright codegen https://your-app-url.com
   ```
   This opens a browser + inspector. Click elements to auto-generate locators.

2. **Browser DevTools:**
   - Open app → F12 → Elements tab
   - Right-click element → Copy → Copy selector / Copy XPath
   - Look for `id`, `data-testid`, `name`, `aria-label` attributes first

3. **Playwright Inspector (during debug):**
   ```bash
   npx playwright test --debug
   ```
   Use the "Pick locator" tool to find stable selectors.

---

## Common Patterns & Anti-Patterns

### ✅ DO
- Use `test.step()` in every PageObject action method
- Use `expect.soft()` for non-critical assertions
- Return new PageObject from workflow methods that navigate
- Use `ENVCONSTANTS` for credentials, never hardcode
- Use `FakeDataUtils` for random test data
- Use named timeout constants, never raw numbers
- Keep page constants and page objects in matching folder structures
- Close page and context in `afterEach`
- **Check if a PageObject function or locator already exists before creating a new one** — avoid duplicates
- **Every test MUST have at least one assertion** — no test without verification
- **Add JSDoc comments on every PageObject function** (`@param`, `@returns` where applicable)
- **Add inline comments in tests to group actions** (e.g., `// Login`, `// Navigate`, `// Verify`)
- Use `waitForPageLoad()` only after navigation or page-changing actions
- Use `waitForTimeout()` only when no better wait strategy exists (e.g., waiting for animation)
- **Make every test independent** — each test should set up its own preconditions and clean up after itself
- **Keep action methods single-purpose** — one line inside `test.step()`, directly calling the utility method with the locator
- **Navigate through UI elements** — click links/buttons to navigate, don't use direct URLs (except for login page)
- **Use UI elements instead of keyboard events** — click buttons instead of pressing Enter, etc.
- **Write optimized, minimal code** — avoid unnecessary steps, functions, or variable assignments

### ❌ DON'T
- Don't guess locators — verify against the actual DOM
- Don't put locators in PageObject files — they belong in PageConstants
- Don't put actions/assertions in PageConstant files — they belong in PageObjects
- Don't use `page.locator()` directly in test specs — go through PageObject methods
- Don't use `page.waitForTimeout()` directly — use `this.waitForTimeout(seconds)` from ActionUtils
- Don't use raw `locator.click()` in PageObjects — use `this.click()` from ActionUtils
- Don't hardcode test data in spec files — use JSON data files
- Don't use `let` variables for PageObjects at describe level — instantiate in each test
- Don't forget `allure.owner()`, `allure.feature()`, `allure.description()` in every test
- Don't create tests without tags
- **Don't create duplicate PageObject functions or locators** — search existing files first
- **Don't create tests without assertions**
- **Don't group multiple input field assertions into one function** — each field gets its own separate verify function. Only table data validation may group multiple column checks in one function.
- **Don't overuse `waitForPageLoad()` or `waitForTimeout()`** — only use when truly needed after navigation or when no better wait exists
- **Don't create dependent tests** — each test must be self-contained and independent
- **Don't assign locators to variables inside action methods** — call the utility method directly with the locator
- **Don't create placeholder locators** — only create locators after visiting and inspecting the actual page
- **Don't navigate directly to pages via URL** — navigate through UI by clicking links/buttons (except login page)
- **Don't use keyboard key press events** — use UI elements (buttons, links) instead
- **Don't write unnecessary steps or functions** — keep code minimal and purposeful

---

## Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| PageConstant class | `{Feature}PageConstant` | `LoginPageConstant` |
| PageObject class | `{Feature}PageObject` | `LoginPageObject` |
| Spec file | `{feature}.spec.ts` | `login.spec.ts` |
| Test data file | `{Feature}Test_Data.json` | `LoginTest_Data.json` |
| Test data key | PascalCase of test name | `"VerifyLoginWithValidRegisteredEmailAndCorrectPassword"` |
| Feature folder | lowercase kebab-case | `forgot-password/` |
| Locator property | `UPPER_SNAKE_CASE` + suffix | `EMAIL_INPUT`, `SAVE_BUTTON` |
| Click method | `clickOn{Element}()` | `clickOnLogin()`, `clickOnSaveButton()` |
| Input method | `enter{Field}()` | `enterEmail()`, `enterPassword()` |
| Other action method | camelCase verb-first | `selectDateFilter()`, `openLoginPage()` |
| Assertion (with param) | `verify{Element}ShouldBe(expected)` | `verifyEmailInputErrorMessageShouldBe("...")` |
| Assertion (no param) | `verify{Element}IsVisible/IsDisplayed/IsEnabled` | `verifyLoginButtonIsVisible()`, `verifyContactCreateSuccessMessageIsDisplayed()` |
| Workflow method | camelCase action name | `login()`, `createRecord()` |
| Test case name | `"Verify {specific behavior}"` — descriptive | `"Verify login with valid registered email and correct password"` |
| Tags | `@kebab-case` | `@forgot-password`, `@regression` |

---

## File Creation Checklist (New Feature)

When adding tests for a new feature `{feature}`:

1. **Create PageConstant:** `page-constants/{feature}/{Feature}PageConstant.ts`
   - Inspect the actual running app for EVERY locator
2. **Create PageObject:** `page-objects/{feature}/{Feature}PageObject.ts`
   - Extends `ActionUtils`, uses the PageConstant
3. **Create test data:** `test-data/{feature-area}/{feature}-data.json`
   - All strings, validation messages, test inputs
4. **Create spec file:** `tests/{feature}/{feature}.spec.ts`
   - Imports PageObject + test data, uses allure annotations
5. **Verify:** Run the tests in headed mode to confirm locators work

---