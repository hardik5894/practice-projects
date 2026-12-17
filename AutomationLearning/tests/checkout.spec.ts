import { test, expect } from '@playwright/test';
import { CheckoutPageObjects } from '../pages/CheckoutPageObjects';

test('Checkout Button Functionality', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/shop");

    const checkoutPageObjects = new CheckoutPageObjects(page);
    await checkoutPageObjects.addItemsToCart();
    await expect(page.locator(".alert.alert-success.alert-dismissible")).toContainText("Success! Thank you! Your order will be delivered in next few weeks :-).");


});
