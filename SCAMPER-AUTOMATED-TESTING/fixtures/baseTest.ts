import { test as base } from '@playwright/test';

type CustomFixtures = {
    superAdminURL: string;
    schoolAdminURL: string;
    teacherURL: string;
    websiteURL: string;
};

export const test = base.extend<CustomFixtures>({
    superAdminURL: [async ({}, use, testInfo) => {
        const configUse = testInfo.project.use as any;
        // Use adminURL from config (mapped to superAdminURL for consistency)
        const url = configUse.adminURL as string;
        await use(url);
    }, { scope: 'test' }],

    schoolAdminURL: [async ({}, use, testInfo) => {
        const configUse = testInfo.project.use as any;
        const url = configUse.schoolAdminURL as string;
        await use(url);
    }, { scope: 'test' }],

    teacherURL: [async ({}, use, testInfo) => {
        const configUse = testInfo.project.use as any;
        const url = configUse.teacherURL as string;
        await use(url);
    }, { scope: 'test' }],

    websiteURL: [async ({}, use, testInfo) => {
        const configUse = testInfo.project.use as any;
        const url = configUse.websiteURL as string;
        await use(url);
    }, { scope: 'test' }],
});

export { expect } from '@playwright/test';
