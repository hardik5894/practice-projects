import { Page } from '@playwright/test';

export class WhoWeServeConstants {

    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    whoWeServeTitleHover = () => this.page.hover("//a/div[contains(text(),'Who we serve')]");
    startupLink = () => this.page.locator(".whatWeDoMenu-module--tech_sub_menu_box--d6341[href$='/who-we-serve/startup/']");
    scaleupLink = () => this.page.locator(".whatWeDoMenu-module--tech_sub_menu_box--d6341[href$='/who-we-serve/scale-up/']");
    enterpriseLink = () => this.page.locator(".whatWeDoMenu-module--tech_sub_menu_box--d6341[href$='/who-we-serve/enterprises/']");
    itfirmsLink = () => this.page.locator(".whatWeDoMenu-module--tech_sub_menu_box--d6341[href$='/who-we-serve/it-firms/']");
    salesforcedevelopmentLink = () => this.page.locator(".whatWeDoMenu-module--tech_sub_menu_box--d6341[href$='/salesforce-development/']");
    odoodevelopmentLink = () => this.page.locator(".whatWeDoMenu-module--tech_sub_menu_box--d6341[href$='/odoo-development-company/']");
    aimlLink = () => this.page.locator(".whatWeDoMenu-module--tech_sub_menu_box--d6341[href$='/ai-ml-services/']");
    scrollUpButton = () => this.page.locator(".top-arrow");


}
