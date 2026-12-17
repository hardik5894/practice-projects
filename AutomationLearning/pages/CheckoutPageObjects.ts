import { Page } from "@playwright/test"
import { CheckoutPageConstants } from "./CheckoutPageConstants"

export class CheckoutPageObjects{
page:Page
checkoutPageConstants:CheckoutPageConstants

constructor(page:Page){
    this.page=page
    this.checkoutPageConstants=new CheckoutPageConstants(this.page)
}

async addItemsToCart(){
    await this.checkoutPageConstants.addtoCart1_button().click();
    await this.checkoutPageConstants.addtoCart2_button().click();
    await this.checkoutPageConstants.addtoCart3_button().click();
    await this.checkoutPageConstants.addtoCart4_button().click();
    await this.checkoutPageConstants.checkout_button().click();
    await this.checkoutPageConstants.checkout2_button().click();
    await this.checkoutPageConstants.location_InputField().fill("ind");
    await this.checkoutPageConstants.purchase_button().click();
}


}