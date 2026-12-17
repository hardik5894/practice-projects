import { test as base } from '@playwright/test';

type CustomeFixtures = {
  backOfficeAdminURL: string;
  companyAdminURL: string;
  customerURL: string;
};

export const test = base.extend<CustomeFixtures>({
    backOfficeAdminURL: [async ({}, use, testInfo) => {
    const configUse = testInfo.project.use as any;
    const url = configUse.backOfficeAdminURL as string;
    await use(url);
    }, { scope: 'test' }],

    companyAdminURL: [async ({}, use, testInfo) => {
    const configUse = testInfo.project.use as any;
    const url = configUse.companyAdminURL as string;
    await use(url);
    }, { scope: 'test' }],

    customerURL: [async ({}, use, testInfo) => {
    const configUse = testInfo.project.use as any;
    const url = configUse.customerURL as string;
    await use(url);
    }, { scope: 'test' }],
});

export { expect } from '@playwright/test';