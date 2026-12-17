import { test, expect } from '@playwright/test';

test('My First Test', async ({ page }) => {
    
await page.goto('https://rahulshettyacademy.com/loginpagePractise/#');

let url:string = page.url();
console.log(url);

await expect(page).toHaveURL(/rahulshettyacademy/);
});