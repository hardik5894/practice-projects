// ENV VARIABLES
require('dotenv').config()
export const ENVCONSTANTS = class { 
    // SendGrid Configuration
    static readonly SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    static readonly SENDGRID_API_BASE_URL = "https://api.sendgrid.com";
    
    // User Credentials
    static readonly LOGIN_EMAIL = process.env.USER_EMAIL || 'scamper.admin@yopmail.com';
    static readonly LOGIN_PASSWORD = process.env.USER_PASSWORD || 'Admin@123';
    static readonly LOGIN_USERNAME = process.env.USER_NAME || 'Admin User';
    static readonly ENVIRONMENT = process.env.ENVIRONMENT || 'sandbox';
    static AUTH_TOKEN: string = '';
    static AUTH_TOKEN_TIMESTAMP: any = null;
}