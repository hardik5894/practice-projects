import { test } from '../fixtures/baseTest';
import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import { ProfilePageObjects } from '../page-objects/ProfilePageObjects';
import { expect } from '@playwright/test';
import testdata from '../test-data/sprint1-testdata.json';

test.describe('Profile Management', () => {
    test.beforeEach(async ({ page, superAdminURL }) => {
        const loginPageObject = new LoginPageObjects(page, page.context());
        await loginPageObject.openAdminLoginPage();
        await loginPageObject.adminLogin(
            testdata.adminUser.email,
            testdata.adminUser.password
        );
        await expect(page, 'Should be logged in successfully').toHaveURL(/.*dashboard|.*home/i);
    });

    test('Verify that admin can view profile details', { tag: ['@profile', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const profilePageObjects = new ProfilePageObjects(page, context);
        
        // Navigate to Profile page
        await profilePageObjects.navigateToProfilePage();
        
        // View profile details
        await profilePageObjects.viewProfileDetails();
        
        // Get and verify profile information
        const profileName = await profilePageObjects.getProfileName();
        const profileEmail = await profilePageObjects.getProfileEmail();
        
        expect(profileName.length, 'Profile name should be displayed').toBeGreaterThan(0);
        expect(profileEmail.length, 'Profile email should be displayed').toBeGreaterThan(0);
        expect(profileEmail, 'Profile email should match logged in user').toContain(testdata.adminUser.email);
    });

    test('Verify that admin can edit profile details except email and user role', { tag: ['@profile', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const profilePageObjects = new ProfilePageObjects(page, context);
        
        // Navigate to Profile page
        await profilePageObjects.navigateToProfilePage();
        
        // Edit profile (only firstName, lastName, and phone are editable)
        await profilePageObjects.editProfile({
            firstName: testdata.profile.updatedFirstName,
            lastName: testdata.profile.updatedLastName,
            phone: testdata.profile.updatedPhone,
            countryCode: testdata.profile.countryCode
        });
        
        // Verify profile updated successfully
        await profilePageObjects.verifyProfileUpdated();
    });
});
