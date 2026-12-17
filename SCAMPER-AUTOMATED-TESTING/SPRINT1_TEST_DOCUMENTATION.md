# Sprint-1 Test Cases Documentation

## Overview
This document describes the Playwright functional test cases created for Sprint-1 of the K-12 Course Management system.

## Test Coverage

### 1. Forgot Password
**Test File:** `tests/forgot-password.spec.ts`

#### Test Cases:
1. **Verify that user can request password reset via forgot password link**
   - Clicks on forgot password link
   - Enters email address
   - Submits request
   - Verifies success message

2. **Verify that user receives reset password link via email and can reset password**
   - Requests password reset
   - Retrieves reset link from email (using Mailtrap)
   - Navigates to reset password page
   - Resets password with new password
   - Verifies password reset success
   - Verifies user can login with new password

**Page Objects:**
- `ForgotPasswordPageObjects`
- `ForgotPasswordPageConstants`

**Utilities Used:**
- `mailtrap-utils.ts` for email retrieval

---

### 2. Terms and Conditions
**Test File:** `tests/terms-and-conditions.spec.ts`

#### Test Cases:
1. **Verify that admin can edit and save terms and conditions**
   - Navigates to Terms and Conditions page
   - Clicks Edit button
   - Updates content in HTML editor
   - Saves changes
   - Verifies success message

2. **Verify that admin can view current terms and conditions**
   - Navigates to Terms and Conditions page
   - Retrieves current content
   - Verifies content is displayed

**Page Objects:**
- `TermsAndConditionsPageObjects`
- `TermsAndConditionsPageConstants`

---

### 3. Privacy Policy
**Test File:** `tests/privacy-policy.spec.ts`

#### Test Cases:
1. **Verify that admin can edit and save privacy policy**
   - Navigates to Privacy Policy page
   - Clicks Edit button
   - Updates content in HTML editor
   - Saves changes
   - Verifies success message

2. **Verify that admin can view current privacy policy**
   - Navigates to Privacy Policy page
   - Retrieves current content
   - Verifies content is displayed

**Page Objects:**
- `PrivacyPolicyPageObjects`
- `PrivacyPolicyPageConstants`

---

### 4. Profile Management
**Test File:** `tests/profile.spec.ts`

#### Test Cases:
1. **Verify that admin can view profile details**
   - Navigates to Profile page
   - Views profile information
   - Verifies name and email are displayed
   - Verifies email matches logged in user

2. **Verify that admin can edit profile details except email**
   - Navigates to Profile page
   - Clicks Edit button
   - Updates name, phone, and address
   - Verifies email field is disabled
   - Saves changes
   - Verifies success message

**Page Objects:**
- `ProfilePageObjects`
- `ProfilePageConstants`

---

### 5. Change Password
**Test File:** `tests/change-password.spec.ts`

#### Test Cases:
1. **Verify that user can change password successfully**
   - Navigates to Change Password page
   - Enters current password
   - Enters new password
   - Confirms new password
   - Submits change password request
   - Verifies success message
   - Verifies user can login with new password

2. **Verify that user cannot change password with incorrect current password**
   - Navigates to Change Password page
   - Enters incorrect current password
   - Enters new password
   - Submits request
   - Verifies error message

3. **Verify that user cannot change password when new password and confirm password do not match**
   - Navigates to Change Password page
   - Enters current password
   - Enters new password
   - Enters different confirm password
   - Submits request
   - Verifies password mismatch error

**Page Objects:**
- `ChangePasswordPageObjects`
- `ChangePasswordPageConstants`

---

### 6. Logout
**Test File:** `tests/logout.spec.ts`

#### Test Cases:
1. **Verify that user can logout from the platform**
   - Logs in as admin
   - Clicks logout button
   - Verifies redirect to login page

**Page Objects:**
- `LoginPageObjects` (logout methods added)
- `LoginPageConstants` (logout locators added)

---

## File Structure

```
page-constants/
├── ForgotPasswordPageConstants.ts
├── TermsAndConditionsPageConstants.ts
├── PrivacyPolicyPageConstants.ts
├── ProfilePageConstants.ts
├── ChangePasswordPageConstants.ts
└── LoginPageConstants.ts (updated)

page-objects/
├── ForgotPasswordPageObjects.ts
├── TermsAndConditionsPageObjects.ts
├── PrivacyPolicyPageObjects.ts
├── ProfilePageObjects.ts
├── ChangePasswordPageObjects.ts
└── LoginPageObjects.ts (updated)

tests/
├── forgot-password.spec.ts
├── terms-and-conditions.spec.ts
├── privacy-policy.spec.ts
├── profile.spec.ts
├── change-password.spec.ts
└── logout.spec.ts

test-data/
└── sprint1-testdata.json
```

## Test Data

All test data is stored in `test-data/sprint1-testdata.json`:
- Admin user credentials
- Forgot password test data
- Terms and conditions content
- Privacy policy content
- Profile update data
- Change password test data

## Running Tests

### Run all Sprint-1 tests:
```bash
npx playwright test tests/forgot-password.spec.ts tests/terms-and-conditions.spec.ts tests/privacy-policy.spec.ts tests/profile.spec.ts tests/change-password.spec.ts tests/logout.spec.ts
```

### Run specific feature tests:
```bash
# Forgot Password
npx playwright test tests/forgot-password.spec.ts

# Terms and Conditions
npx playwright test tests/terms-and-conditions.spec.ts

# Privacy Policy
npx playwright test tests/privacy-policy.spec.ts

# Profile
npx playwright test tests/profile.spec.ts

# Change Password
npx playwright test tests/change-password.spec.ts

# Logout
npx playwright test tests/logout.spec.ts
```

### Run by tags:
```bash
# Run all regression tests
npx playwright test --grep "@regression"

# Run specific feature tag
npx playwright test --grep "@forgot-password"
npx playwright test --grep "@terms-conditions"
npx playwright test --grep "@privacy-policy"
npx playwright test --grep "@profile"
npx playwright test --grep "@change-password"
npx playwright test --grep "@logout"
```

## Prerequisites

1. **Mailtrap Configuration** (for Forgot Password tests):
   - Set up Mailtrap API credentials in `.env` file
   - Configure `ENVCONSTANTS` in `utils/environment-constants.ts`

2. **Test Data**:
   - Update `test-data/sprint1-testdata.json` with valid credentials
   - Ensure admin user exists in the system

3. **Locators**:
   - Update locators in page constants files to match your application's actual selectors
   - Common locator patterns are used, but may need adjustment

## Notes

1. **HTML Editor**: The tests assume a Quill editor or similar contenteditable element. Update locators if using a different editor.

2. **Email Testing**: Forgot password tests use Mailtrap for email verification. Ensure Mailtrap is configured correctly.

3. **Timeouts**: Some tests have extended timeouts (120-180 seconds) for email processing. Adjust as needed.

4. **Locator Flexibility**: Page constants use multiple locator strategies (`.or()`) to handle different UI implementations.

5. **Test Isolation**: Each test logs in fresh to ensure test isolation.

## Customization

### Updating Locators:
Edit the corresponding `PageConstants` file:
```typescript
// Example: Update logout button locator
LOGOUT_BUTTON = () => this.page.getByRole('button', { name: 'Sign Out' });
```

### Adding Test Data:
Edit `test-data/sprint1-testdata.json`:
```json
{
  "adminUser": {
    "email": "your-admin@email.com",
    "password": "YourPassword@123"
  }
}
```

## Troubleshooting

1. **Email not found**: Check Mailtrap configuration and ensure emails are being sent
2. **Locator not found**: Update locators in page constants to match your UI
3. **Timeout errors**: Increase timeout values in test files if needed
4. **Login failures**: Verify credentials in test data file
