import { Page } from "@playwright/test";

export class LoginPageConstants {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  // Back Office Login Page Locators
  backofficeUsernameInputField = () => this.page.getByRole('textbox', { name: 'Username *' });
  backofficePasswordInputField = () => this.page.getByRole('textbox', { name: 'Password' });
  backofficeLoginButton = () => this.page.getByRole('button', { name: 'Log in' });
  backofficeEmailOtpRadioButton = () => this.page.locator('span').nth(1);
  backofficeSendOtpButton = () => this.page.getByRole('button', { name: 'Send OTP' });
  backoffceOtpInputField = () => this.page.getByRole('spinbutton', { name: 'Enter your OTP' });
  backofficeSubmitButton = () => this.page.getByRole('button', { name: 'Submit' });

  // Company Admin Login Page Locators
  companyAdminUsernameInputField = () => this.page.getByPlaceholder('Username');
  companyAdminPasswordInputField = () => this.page.getByPlaceholder('Password');
  companyAdminLoginButton = () => this.page.locator("button[type='submit']");
  companyAdminEmailOtpRadioButton = () => this.page.getByRole('radio', { name: 'Email' });
  companyAdminSubmitButton = () => this.page.getByRole('button', { name: 'Submit' });
  companyAdminOtpInputField = () => this.page.getByPlaceholder('Enter your OTP', { exact: true });
  companyAdminSubmitOtpButton = () => this.page.getByRole('button', { name: 'Submit', exact: true });

  // Customer Login Page Locators
  customerPayerAccountNumberInputField = () => this.page.getByPlaceholder('Enter Your Payer Account Number', { exact: true });
  customerAccessCodeInputField = () => this.page.getByPlaceholder('Enter Your Access Code', { exact: true });
  customerLoginButton = () => this.page.getByText('Login', { exact: true });
  customerEmailOtpRadioButton = () => this.page.getByRole('radio', { name: 'Email' });
  customerOtpSubmitButton = () => this.page.getByText('Submit', { exact: true });
  customerOtpInputField = () => this.page.getByPlaceholder('Enter your OTP', { exact: true });
  customerSubmitOtpButton = () => this.page.getByText('Submit', { exact: true });

}