import { test, expect } from '@playwright/test';
import { ContactUsPageConstants } from '../pages/PageConstants';
import { PageObjects } from '../pages/PageObjects';
import testdata from '../testdata/contactus.json';

test('Contact Us', async ({ page }) => {
  await page.goto('https://www.agileinfoways.com/');

  const contactUsPageObject = new PageObjects(page);

  await PageObjects.ContactUs(testdata.fullname, testdata.phonenumber, testdata.email, testdata.budget, testdata.projectdetails);
;
});