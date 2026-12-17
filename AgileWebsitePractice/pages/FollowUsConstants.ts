import { Page } from "@playwright/test";

export class FollowUsConstants {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }
    // Locator for Follow Us section
    followUsSection = () => this.page.locator(".footerTop-module--footer_social--8c178").scrollIntoViewIfNeeded({ timeout: 10000 });

    // Locators for social media links
    followUsOnYoutube = () => this.page.locator("//a[@href='https://www.youtube.com/agileinfowayspvtltd']//*[name()='svg']");
    followUsOnLinkedIn = () => this.page.locator("//a[@href='https://www.linkedin.com/company/agile-infoways-pvt-ltd-/']//*[name()='svg']");
    followUsOnX = () => this.page.locator("//a[@href='https://twitter.com/agileinfoways']//*[name()='svg']");
    followUsOnFacebook = () => this.page.locator("//a[@href='https://www.facebook.com/AgileInfoways']//*[name()='svg']");
    followUsOnInstagram = () => this.page.locator("//a[@href='https://www.instagram.com/agileinfoways/']//*[name()='svg']");
}