import { test } from '../fixtures/baseTest';
import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import { TermsAndConditionsPageObjects } from '../page-objects/TermsAndConditionsPageObjects';
import { expect } from '@playwright/test';
import testdata from '../test-data/sprint1-testdata.json';

test.describe('Terms and Conditions Management', () => {
    test.beforeEach(async ({ page, superAdminURL }) => {
        const loginPageObject = new LoginPageObjects(page, page.context());
        await loginPageObject.openAdminLoginPage();
        await loginPageObject.adminLogin(
            testdata.adminUser.email,
            testdata.adminUser.password
        );
        await expect(page, 'Should be logged in successfully').toHaveURL(/.*dashboard|.*home/i);
    });

    test('Verify that admin can edit and save terms and conditions', { tag: ['@terms-conditions', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const termsAndConditionsPageObjects = new TermsAndConditionsPageObjects(page, context);
        
        // Navigate to Terms and Conditions page
        await termsAndConditionsPageObjects.navigateToTermsAndConditionsPage();
        
        // Edit and save terms and conditions
        await termsAndConditionsPageObjects.editAndSaveTermsAndConditions(
            testdata.termsAndConditions.updatedContent
        );
        
        // Verify success message
        await termsAndConditionsPageObjects.verifyTermsAndConditionsUpdated();
    });

    test('Verify that admin can view current terms and conditions', { tag: ['@terms-conditions', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const termsAndConditionsPageObjects = new TermsAndConditionsPageObjects(page, context);
        
        // Navigate to Terms and Conditions page
        await termsAndConditionsPageObjects.navigateToTermsAndConditionsPage();
        
        // Get current content
        const currentContent = await termsAndConditionsPageObjects.getCurrentTermsContent();
        
        // Verify content is displayed
        expect(currentContent.length, 'Terms and conditions content should be displayed').toBeGreaterThan(0);
    });
});
