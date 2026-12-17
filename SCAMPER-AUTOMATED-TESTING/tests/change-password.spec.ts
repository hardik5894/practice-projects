import { test } from '../fixtures/baseTest';
import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import { ChangePasswordPageObjects } from '../page-objects/ChangePasswordPageObjects';
import { expect } from '@playwright/test';
import testdata from '../test-data/sprint1-testdata.json';

test.describe('Change Password Functionality', () => {
    test.beforeEach(async ({ page, superAdminURL }) => {
        const loginPageObject = new LoginPageObjects(page, page.context());
        await loginPageObject.openAdminLoginPage();
        await loginPageObject.adminLogin(
            testdata.adminUser.email,
            testdata.adminUser.password
        );
        await expect(page, 'Should be logged in successfully').toHaveURL(/.*dashboard|.*home/i);
    });

    test('Verify that user can change password successfully', { tag: ['@change-password', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const changePasswordPageObjects = new ChangePasswordPageObjects(page, context);
        
        // Navigate to Change Password page
        await changePasswordPageObjects.navigateToChangePasswordPage();
        
        // Change password
        await changePasswordPageObjects.changePassword(
            testdata.changePassword.currentPassword,
            testdata.changePassword.newPassword,
            testdata.changePassword.confirmPassword
        );
        
        // Verify password changed successfully
        await changePasswordPageObjects.verifyPasswordChangedSuccessfully();
        
        // Verify user can login with new password
        const loginPageObject = new LoginPageObjects(page, context);
        await loginPageObject.logout();
        await loginPageObject.openAdminLoginPage();
        await loginPageObject.adminLogin(
            testdata.adminUser.email,
            testdata.changePassword.newPassword
        );
        
        // Verify login successful
        await expect(page, 'Should be logged in successfully with new password').toHaveURL(/.*dashboard|.*home/i);
    });

    test('Verify that user cannot change password with incorrect current password', { tag: ['@change-password', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const changePasswordPageObjects = new ChangePasswordPageObjects(page, context);
        
        // Navigate to Change Password page
        await changePasswordPageObjects.navigateToChangePasswordPage();
        
        // Try to change password with incorrect current password
        await changePasswordPageObjects.changePassword(
            testdata.changePassword.incorrectCurrentPassword,
            testdata.changePassword.newPassword,
            testdata.changePassword.confirmPassword
        );
        
        // Verify error message
        await changePasswordPageObjects.verifyIncorrectCurrentPasswordError();
    });

    test('Verify that user cannot change password when new password and confirm password do not match', { tag: ['@change-password', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(60000);
        const changePasswordPageObjects = new ChangePasswordPageObjects(page, context);
        
        // Navigate to Change Password page
        await changePasswordPageObjects.navigateToChangePasswordPage();
        
        // Try to change password with mismatched passwords
        await changePasswordPageObjects.changePassword(
            testdata.changePassword.currentPassword,
            testdata.changePassword.newPassword,
            testdata.changePassword.mismatchPassword
        );
        
        // Verify password mismatch error
        await changePasswordPageObjects.verifyPasswordMismatchError();
    });
});
