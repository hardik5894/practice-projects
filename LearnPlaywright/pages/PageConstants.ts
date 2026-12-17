import { Page } from "@playwright/test";

export class ContactUsPageConstants {
    page: Page

    constructor(page: Page) {
        this.page = page;
    }

    getstarted_Button = this.page.getByRole('button', { name: 'Get started' });
    fullname_InputField = this.page.locator('.businessForm-module--input_grp--9a08e[name="fullname"]');
    phonenumber_InputField = this.page.locator('.PhoneInputInput');
    email_InputField = this.page.locator('.businessForm-module--input_grp--9a08e[name="email"]');
    budget_InputField = this.page.locator('.businessForm-module--input_grp--9a08e[name="budget"]');
    projectdetails_InputField = this.page.locator('.businessForm-module--input_grp--9a08e[name="projectdetail"]');
    privacyPolicy_Checkbox = this.page.locator('//div/input[@name="check"]');
    sendmessage_Button = this.page.getByRole('button', { name: 'Send Message' });
}
