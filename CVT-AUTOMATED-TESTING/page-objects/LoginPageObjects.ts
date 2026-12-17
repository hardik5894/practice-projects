import { test, Page, expect} from '@playwright/test';
import { LoginPageConstants } from '../page-constants/LoginPageConstants';

export class LoginPageObjects {
  page: Page;
  LoginPageConstants: LoginPageConstants;
    constructor(page: Page) {
        this.page = page;
        this.LoginPageConstants = new LoginPageConstants(page);
    }


    //Actions
    async backOfficeAdminLogin(backOfficeAdminURL: string, adminUsername: string, adminPassword: string, backOfficeAdminOtp: string) {
        await test.step('Navigate to Back Office URL and perform admin login', async () => {
        await this.page.goto(backOfficeAdminURL);
        await this.LoginPageConstants.backofficeUsernameInputField().fill(adminUsername);
        await this.LoginPageConstants.backofficePasswordInputField().fill(adminPassword);
        await this.LoginPageConstants.backofficeLoginButton().click();
        await this.LoginPageConstants.backofficeEmailOtpRadioButton().click();
        await this.LoginPageConstants.backofficeSendOtpButton().click();
        await this.LoginPageConstants.backoffceOtpInputField().fill(backOfficeAdminOtp);
        await this.LoginPageConstants.backofficeSubmitButton().click();
    });
    }

    async backOfficeManagerLogin(backOfficeAdminURL: string, managerUsername: string, managerPassword: string, managerOtp: string) {
        await test.step('Navigate to Back Office URL and perform manager login', async () => {
        await this.page.goto(backOfficeAdminURL);
        await this.LoginPageConstants.backofficeUsernameInputField().fill(managerUsername);
        await this.LoginPageConstants.backofficePasswordInputField().fill(managerPassword);
        await this.LoginPageConstants.backofficeLoginButton().click();
        await this.LoginPageConstants.backofficeEmailOtpRadioButton().click();
        await this.LoginPageConstants.backofficeSendOtpButton().click();
        await this.LoginPageConstants.backoffceOtpInputField().fill(managerOtp);
        await this.LoginPageConstants.backofficeSubmitButton().click();
    });
    }

    async backOfficeStaffLogin(backOfficeAdminURL: string, agentUsername: string, agentPassword: string, agentOtp: string) {
        await test.step('Navigate to Back Office URL and perform agent login', async () => {
        await this.page.goto(backOfficeAdminURL);
        await this.LoginPageConstants.backofficeUsernameInputField().fill(agentUsername);
        await this.LoginPageConstants.backofficePasswordInputField().fill(agentPassword);
        await this.LoginPageConstants.backofficeLoginButton().click();
        await this.LoginPageConstants.backofficeEmailOtpRadioButton().click();
        await this.LoginPageConstants.backofficeSendOtpButton().click();
        await this.LoginPageConstants.backoffceOtpInputField().fill(agentOtp);
        await this.LoginPageConstants.backofficeSubmitButton().click();
    });
    }

    async companyAdminLogin(companyAdminURL: string, companyAdminUsername: string, companyAdminPassword: string, companyAdminOtp: string) {
        await test.step('Navigate to Company Admin URL and perform company admin login', async () => {
        await this.page.goto(companyAdminURL);
        await this.LoginPageConstants.companyAdminUsernameInputField().fill(companyAdminUsername);
        await this.LoginPageConstants.companyAdminPasswordInputField().fill(companyAdminPassword);
        await this.LoginPageConstants.companyAdminLoginButton().click();
        await this.LoginPageConstants.companyAdminEmailOtpRadioButton().click();
        await this.LoginPageConstants.companyAdminSubmitButton().click();
        await this.LoginPageConstants.companyAdminOtpInputField().fill(companyAdminOtp);
        await this.LoginPageConstants.companyAdminSubmitOtpButton().click();
    });
    }

    async customerLogin(customerURL: string, payerAccountNumber: string, accessCode: string, customerOtp: string) {
        await test.step('Navigate to Customer URL and perform customer login', async () => {
        await this.page.goto(customerURL);
        await this.LoginPageConstants.customerPayerAccountNumberInputField().fill(payerAccountNumber);
        await this.LoginPageConstants.customerAccessCodeInputField().fill(accessCode);
        await this.LoginPageConstants.customerLoginButton().click();
        await this.LoginPageConstants.customerEmailOtpRadioButton().click();
        await this.LoginPageConstants.customerSubmitOtpButton().click();
        await this.LoginPageConstants.customerOtpInputField().fill(customerOtp);
        await this.LoginPageConstants.customerSubmitOtpButton().click();
    });
    }

    //Assertions
    async verifyBackOfficeAdminLoginSuccessful() {
        await test.step('Verify Back Office Admin login is successful', async () => {
        await expect(this.page, 'Back Office Admin login verification').toHaveURL(/.*binc-escalation.*/);
        });
    }

    async verifyBackOfficeManagerLoginSuccessful() {
        await test.step('Verify Back Office Manager login is successful', async () => {
        await expect(this.page, 'Back Office Manager login verification').toHaveURL(/.*escalation-list.*/);
        });
    }

    async verifyBackOfficeAgentLoginSuccessful() {
        await test.step('Verify Back Office Agent login is successful', async () => {
        await expect(this.page, 'Back Office Agent login verification').toHaveURL(/.*validate-list.*/);
        });
    }

    async verifyCompanyAdminLoginSuccessful() {
        await test.step('Verify Company Admin login is successful', async () => {
        await expect(this.page, 'Company Admin login verification').toHaveURL(/.*admin.*/);
        });
    }

    async verifyCustomerLoginSuccessful() {
        await test.step('Verify Customer login is successful', async () => {
        await expect(this.page, 'Customer login verification').toHaveURL(/.*update-customer-details.*/);
        });
    }
}
export default LoginPageObjects;

