import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://react-chiller-check.agiletechnologies.in/login');
  await page.getByRole('textbox', { name: '* Enter Email' }).click();
  await page.getByRole('textbox', { name: '* Enter Email' }).fill('hardik.gajjar@');
  await page.getByRole('textbox', { name: '* Enter Email' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: '* Enter Email' }).fill('hardik.qa@yopmail.com');
  await page.getByRole('textbox', { name: '* Enter Email' }).press('Tab');
  await page.getByRole('textbox', { name: '* Enter Password' }).fill('Admin@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'Please enter OTP character 1' }).click();
  await page.getByRole('textbox', { name: 'Please enter OTP character 1' }).fill('1');
  await page.getByRole('textbox', { name: 'Please enter OTP character 2' }).fill('2');
  await page.getByRole('textbox', { name: 'Please enter OTP character 3' }).fill('3');
  await page.getByRole('textbox', { name: 'Please enter OTP character 4' }).fill('4');
  await page.getByRole('textbox', { name: 'Please enter OTP character 5' }).fill('5');
  await page.getByRole('textbox', { name: 'Please enter OTP character 6' }).fill('6');
  await page.getByRole('button', { name: 'Verify' }).click();
  await expect(page).toHaveURL('https://react-chiller-check.agiletechnologies.in/dashboard');
});