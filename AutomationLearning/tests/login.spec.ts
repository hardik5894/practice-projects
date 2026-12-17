import { test, expect } from '@playwright/test';
import { LoginPageObjects } from '../pages/LoginPageObjects';
import testdata from '../testdata/logincredentials.json';

test('Login Application', async ({ page  }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/#");

  const loginPageObject = new LoginPageObjects(page);
  await loginPageObject.loginApplication(testdata.username, testdata.password);
});