# Mailtrap Setup Guide

## Issue: 401 Unauthorized Error

If you're getting a `401 Unauthorized` error when running forgot password tests, it means your Mailtrap API credentials are not configured correctly.

## Steps to Fix:

### 1. Get Your Mailtrap API Credentials

1. Log in to your [Mailtrap account](https://mailtrap.io/)
2. Go to **Settings** → **API Tokens**
3. Create a new API token or copy an existing one
4. Go to **Inboxes** → Select your inbox
5. Copy the **Inbox ID** and **Account ID** from the inbox settings

### 2. Create/Update `.env` File

Create a `.env` file in the root of your project (if it doesn't exist) and add the following:

```env
# Environment (sandbox, security, preview, or integration)
ENVIRONMENT=sandbox

# Sandbox Mailtrap Credentials (for testing)
SANDBOX_MAILTRAP_API_TOKEN=your_sandbox_api_token_here
SANDBOX_MAILTRAP_INBOX_ID=your_sandbox_inbox_id_here
SANDBOX_MAILTRAP_ACCOUNT_ID=your_sandbox_account_id_here

# Integration Mailtrap Credentials (for production-like testing)
INTEGRATION_MAILTRAP_API_TOKEN=your_integration_api_token_here
INTEGRATION_MAILTRAP_INBOX_ID=your_integration_inbox_id_here
INTEGRATION_MAILTRAP_ACCOUNT_ID=your_integration_account_id_here
```

### 3. Environment Selection

The code automatically selects credentials based on the `ENVIRONMENT` variable:
- If `ENVIRONMENT` is `sandbox`, `security`, or `preview` → Uses `SANDBOX_*` credentials
- Otherwise → Uses `INTEGRATION_*` credentials

### 4. Verify Configuration

After setting up your `.env` file, verify the configuration:

```typescript
// The code will check these values:
ENVCONSTANTS.MAILTRAP_API_TOKEN
ENVCONSTANTS.INBOX_ID
ENVCONSTANTS.ACCOUNT_ID
```

### 5. Test the Configuration

Run the forgot password test again:

```bash
npx playwright test tests/forgot-password.spec.ts
```

## Troubleshooting

### Error: "MAILTRAP_API_TOKEN is not set"
- **Solution**: Make sure your `.env` file exists and contains the correct token
- Check that the token name matches: `SANDBOX_MAILTRAP_API_TOKEN` or `INTEGRATION_MAILTRAP_API_TOKEN`

### Error: "401 Unauthorized"
- **Solution**: 
  - Verify your API token is correct and active
  - Check that the Account ID and Inbox ID match your Mailtrap account
  - Ensure the token has the correct permissions

### Error: "No emails found in the inbox"
- **Solution**: 
  - Make sure emails are being sent to the Mailtrap inbox
  - Check that the inbox ID is correct
  - Verify the email subject matches what you're searching for

## Alternative: Skip Email Testing

If you don't want to use Mailtrap for testing, you can modify the test to skip email verification:

```typescript
// In forgot-password.spec.ts, comment out the email-related test
test.skip('Verify that user receives reset password link via email...', async ({ page, context }) => {
    // Test code here
});
```

## Mailtrap API Documentation

For more information, visit:
- [Mailtrap API Documentation](https://api-docs.mailtrap.io/)
- [Mailtrap Testing Inbox](https://mailtrap.io/testing-inbox/)
