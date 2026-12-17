import { test } from '../fixtures/baseTest';
import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import { PrivacyPolicyPageObjects } from '../page-objects/PrivacyPolicyPageObjects';
import { expect } from '@playwright/test';
import testdata from '../test-data/sprint1-testdata.json';

test.describe('Privacy Policy Management', () => {
    test.beforeEach(async ({ page, superAdminURL }) => {
        const loginPageObject = new LoginPageObjects(page, page.context());
        await loginPageObject.openAdminLoginPage();
        await loginPageObject.adminLogin(
            testdata.adminUser.email,
            testdata.adminUser.password
        );
        await expect(page, 'Should be logged in successfully').toHaveURL(/.*dashboard|.*home/i);
    });

    test('Verify that admin can edit and save privacy policy', { tag: ['@privacy-policy', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const privacyPolicyPageObjects = new PrivacyPolicyPageObjects(page, context);
        
        // Navigate to Privacy Policy page
        await privacyPolicyPageObjects.navigateToPrivacyPolicyPage();
        
        // Edit and save privacy policy
        await privacyPolicyPageObjects.editAndSavePrivacyPolicy(
            testdata.privacyPolicy.updatedContent
        );
        
        // Verify success message
        await privacyPolicyPageObjects.verifyPrivacyPolicyUpdated();
    });

    test('Verify that admin can view current privacy policy', { tag: ['@privacy-policy', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const privacyPolicyPageObjects = new PrivacyPolicyPageObjects(page, context);
        
        // Navigate to Privacy Policy page
        await privacyPolicyPageObjects.navigateToPrivacyPolicyPage();
        
        // Get current content
        const currentContent = await privacyPolicyPageObjects.getCurrentPrivacyPolicyContent();
        
        // Verify content is displayed
        expect(currentContent.length, 'Privacy policy content should be displayed').toBeGreaterThan(0);
    });
});
