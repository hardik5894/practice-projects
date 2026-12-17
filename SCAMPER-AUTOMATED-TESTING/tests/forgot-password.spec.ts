import { test } from '../fixtures/baseTest';
import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import { ForgotPasswordPageObjects } from '../page-objects/ForgotPasswordPageObjects';
import { expect } from '@playwright/test';
import testdata from '../test-data/sprint1-testdata.json';

test.describe('Forgot Password Functionality', () => {
    test.beforeEach(async ({ page, superAdminURL }) => {
        const loginPageObject = new LoginPageObjects(page, page.context());
        await loginPageObject.openAdminLoginPage();
    });

    test('Verify that user can request password reset via forgot password link', { tag: ['@forgot-password', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(120000);
        const forgotPasswordPageObjects = new ForgotPasswordPageObjects(page, context);
        
        // Request password reset
        await forgotPasswordPageObjects.requestPasswordReset(testdata.forgotPassword.validEmail);
        
        // Verify success message
        await forgotPasswordPageObjects.verifyPasswordResetEmailSent();
    });

    test('Verify that user receives reset password link via email and can reset password', { tag: ['@forgot-password', '@regression'] }, async ({ page, context }) => {
        test.setTimeout(180000);
        const forgotPasswordPageObjects = new ForgotPasswordPageObjects(page, context);
        
        // Request password reset
        await forgotPasswordPageObjects.requestPasswordReset(testdata.forgotPassword.validEmail);
        await forgotPasswordPageObjects.verifyPasswordResetEmailSent();
        
        // Get reset link from email
        const resetLink = await forgotPasswordPageObjects.getResetPasswordLinkFromEmail(
            testdata.forgotPassword.validEmail,
            'Reset Password'
        );
        
        // Navigate to reset password page
        await forgotPasswordPageObjects.navigateToResetPasswordPage(resetLink);
        
        // Reset password
        await forgotPasswordPageObjects.resetPassword(
            testdata.forgotPassword.newPassword,
            testdata.forgotPassword.confirmPassword
        );
        
        // Verify password reset success
        await forgotPasswordPageObjects.verifyPasswordResetSuccess();
        
        // Verify user can login with new password
        const loginPageObject = new LoginPageObjects(page, context);
        await loginPageObject.openAdminLoginPage();
        await loginPageObject.adminLogin(
            testdata.forgotPassword.validEmail,
            testdata.forgotPassword.newPassword
        );
        
        // Verify login successful (check for dashboard or redirect)
        await expect(page, 'Should be logged in successfully').toHaveURL(/.*dashboard|.*home/i);
    });
});
