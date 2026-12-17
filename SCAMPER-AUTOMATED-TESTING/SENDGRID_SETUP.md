# SendGrid Setup Guide for Forgot Password Tests

## Overview

SendGrid is used for sending password reset emails. Since SendGrid's Activity Feed API doesn't provide email body content, we retrieve the reset token from your application database.

## Setup Steps

### 1. Get SendGrid API Key

1. Log in to your [SendGrid account](https://app.sendgrid.com/)
2. Go to **Settings** → **API Keys**
3. Create a new API key with **Full Access** or **Mail Send** permissions
4. Copy the API key (you won't be able to see it again)

### 2. Configure Environment Variables

Create or update your `.env` file in the project root:

```env
# SendGrid Configuration
SENDGRID_API_KEY=your_sendgrid_api_key_here

# Database Configuration (for retrieving reset tokens)
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_TYPE=mysql  # or postgresql, mongodb, sqlite
```

### 3. Install Database Client (if needed)

Based on your database type, install the appropriate client:

```bash
# For MySQL
npm install mysql2

# For PostgreSQL
npm install pg

# For MongoDB
npm install mongodb

# For SQLite
npm install sqlite3
```

### 4. Implement Database Query

Update `utils/database-utils.ts` to implement `getPasswordResetTokenFromDatabase()` based on your database structure.

**Example for MySQL:**

```typescript
export async function getPasswordResetTokenFromDatabase(email: string): Promise<string> {
    const mysql = require('mysql2/promise');
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });
    
    const [rows] = await connection.execute(
        'SELECT reset_token FROM password_resets WHERE email = ? AND expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
        [email]
    );
    
    await connection.end();
    
    if (!rows || rows.length === 0) {
        throw new Error(`No reset token found for ${email}`);
    }
    
    return rows[0].reset_token;
}
```

**Example for PostgreSQL:**

```typescript
export async function getPasswordResetTokenFromDatabase(email: string): Promise<string> {
    const { Pool } = require('pg');
    const pool = new Pool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });
    
    const result = await pool.query(
        'SELECT reset_token FROM password_resets WHERE email = $1 AND expires_at > NOW() ORDER BY created_at DESC LIMIT 1',
        [email]
    );
    
    await pool.end();
    
    if (!result.rows || result.rows.length === 0) {
        throw new Error(`No reset token found for ${email}`);
    }
    
    return result.rows[0].reset_token;
}
```

### 5. Update Reset Link Pattern

If your reset password URL pattern is different, update `constructResetPasswordLink()` in `utils/database-utils.ts`:

```typescript
export function constructResetPasswordLink(token: string, baseUrl?: string): string {
    const url = baseUrl || 'https://stage.scamper.education';
    // Update this pattern to match your application's reset password URL
    return `${url}/reset-password?token=${token}`;
    // Or: return `${url}/auth/reset-password/${token}`;
    // Or: return `${url}/password/reset?token=${token}`;
}
```

## How It Works

1. **User requests password reset** → Test clicks "Forgot Password" and submits email
2. **Application sends email via SendGrid** → Email is sent to user's email address
3. **Application stores reset token in database** → Token is saved in password_resets table
4. **Test verifies email was sent** → Uses SendGrid API to verify email was sent
5. **Test retrieves token from database** → Queries database for the reset token
6. **Test constructs reset link** → Builds the reset password URL with the token
7. **Test navigates and resets password** → Uses the link to complete password reset

## Database Schema Expected

Your `password_resets` table should have at least these columns:

```sql
CREATE TABLE password_resets (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL,
    reset_token VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    INDEX idx_email (email),
    INDEX idx_token (reset_token)
);
```

## Alternative Approaches

### Option 1: SendGrid Event Webhook

If you prefer to capture email content via webhook:

1. Set up a webhook endpoint in your application
2. Configure SendGrid Event Webhook to send events to your endpoint
3. Store email content when webhook receives the event
4. Retrieve email content from your storage

### Option 2: Direct Database Query

This is the current approach - query the database directly for the reset token.

### Option 3: Test Email Service

Use a test email service (like Mailtrap) that provides email content via API.

## Troubleshooting

### Error: "SENDGRID_API_KEY is not set"
- **Solution**: Add `SENDGRID_API_KEY` to your `.env` file

### Error: "401 Unauthorized" from SendGrid
- **Solution**: Check that your API key is correct and has proper permissions

### Error: "Reset token not found in database"
- **Solution**: 
  - Verify your database connection settings
  - Check that the reset token was saved to the database
  - Verify the table name and column names match your schema
  - Check that the token hasn't expired

### Error: "getPasswordResetTokenFromDatabase not implemented"
- **Solution**: Implement the function in `utils/database-utils.ts` based on your database type

## Testing

Run the forgot password test:

```bash
npx playwright test tests/forgot-password.spec.ts
```

The test will:
1. Request password reset
2. Verify email was sent via SendGrid
3. Retrieve reset token from database
4. Complete password reset flow
