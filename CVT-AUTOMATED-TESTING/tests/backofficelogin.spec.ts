import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import testdata from '../test-data/logincredentials.json';
import { test } from '../fixtures/baseTest';

test("Backoffice Admin Login Test", async ({ page, backOfficeAdminURL }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page);

    await loginPage.backOfficeAdminLogin(
        backOfficeAdminURL,
        testdata.validBackOfficeAdmin.adminUsername,
        testdata.validBackOfficeAdmin.adminPassword,
        testdata.validBackOfficeAdmin.backOfficeAdminOtp
    );
    await loginPage.verifyBackOfficeAdminLoginSuccessful();
});

test("Backoffice Manager Login Test", async ({ page, backOfficeAdminURL }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page);

    await loginPage.backOfficeManagerLogin(
        backOfficeAdminURL,
        testdata.validBackOfficeManager.managerUsername,
        testdata.validBackOfficeManager.managerPassword,
        testdata.validBackOfficeManager.managerOtp
    );
    await loginPage.verifyBackOfficeManagerLoginSuccessful();
});

test("Backoffice Agent Login Test", async ({ page, backOfficeAdminURL }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page);

    await loginPage.backOfficeStaffLogin(
        backOfficeAdminURL,
        testdata.validBackOfficeAgent.agentUsername,
        testdata.validBackOfficeAgent.agentPassword,
        testdata.validBackOfficeAgent.agentOtp
    );
    await loginPage.verifyBackOfficeAgentLoginSuccessful();
});

test("Company Admin Login Test", async ({ page, companyAdminURL }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page);

    await loginPage.companyAdminLogin(
        companyAdminURL,
        testdata.validCompanyAdminUser.companyAdminUsername,
        testdata.validCompanyAdminUser.companyAdminPassword,
        testdata.validCompanyAdminUser.companyAdminOtp
    );
    await loginPage.verifyCompanyAdminLoginSuccessful();
});

test("Customer Login Test", async ({ page, customerURL }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page);

    await loginPage.customerLogin(
        customerURL,
        testdata.validCustomerUser.payerAccountNumber,
        testdata.validCustomerUser.accessCode,
        testdata.validCustomerUser.customerOtp
    );
    await loginPage.verifyCustomerLoginSuccessful();
});

test.afterEach(async ({ page }) => {
    await page.close();
    await page.context().close();
});