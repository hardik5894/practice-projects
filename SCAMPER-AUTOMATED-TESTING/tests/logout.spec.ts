import { test } from '../fixtures/baseTest';
import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import { expect } from '@playwright/test';
import testdata from '../test-data/sprint1-testdata.json';

test.describe('Logout Functionality', () => {
    test.beforeEach(async ({ page, superAdminURL }) => {
        const loginPageObject = new LoginPageObjects(page, page.context());
        await loginPageObject.openAdminLoginPage();
        await loginPageObject.adminLogin(
            testdata.adminUser.email,
            testdata.adminUser.password
        );
        await expect(page, 'Should be logged in successfully').toHaveURL(/.*dashboard|.*home/i);
    });

    test('Verify that user can logout from the platform', { tag: ['@logout', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const loginPageObject = new LoginPageObjects(page, context);
        
        // Logout from the platform
        await loginPageObject.logout();
        
        // Verify logout successful
        await loginPageObject.verifyLogoutSuccessful();
    });
});
