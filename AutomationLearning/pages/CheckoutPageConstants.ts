import { Page } from "playwright";

export class CheckoutPageConstants {

page:Page

constructor(page:Page){
    this.page=page
}

addtoCart1_button = () => this.page.locator("(//button[@class='btn btn-info'])[1]");
addtoCart2_button = () => this.page.locator("(//button[@class='btn btn-info'])[2]");
addtoCart3_button = () => this.page.locator("(//button[@class='btn btn-info'])[3]");
addtoCart4_button = () => this.page.locator("(//button[@class='btn btn-info'])[4]");
checkout_button = () => this.page.locator("[class='nav-link btn btn-primary']");
checkout2_button = () => this.page.locator("//td/button[contains(text(),'Checkout')]");
location_InputField = () => this.page.locator("[id='country']");
purchase_button = () => this.page.locator(".btn.btn-success.btn-lg");
}