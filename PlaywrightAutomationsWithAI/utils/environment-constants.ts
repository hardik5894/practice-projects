import dotenv from 'dotenv';

// ENV VARIABLES
dotenv.config();

const ENVIRONMENT = process.env.ENVIRONMENT || 'dev';

// Helper function to get environment-specific URL
function getEnvVariable(baseKey: string): string | undefined {
    const envKey = `${ENVIRONMENT.toUpperCase()}_${baseKey}`;
    return process.env[envKey];
}

function getNumberEnvVariable(key: string, fallback: number): number {
    const value = Number(process.env[key]);
    return Number.isFinite(value) && value > 0 ? value : fallback;
}

export const ENVCONSTANTS = class {
    // Temporary email configuration
    static readonly MAILDROP_DOMAIN = process.env.MAILDROP_DOMAIN || 'maildrop.cc';
    static readonly MAILDROP_API_URL = process.env.MAILDROP_API_URL || 'https://api.maildrop.cc/graphql';
    static readonly MAILDROP_REQUEST_RETRY_COUNT = getNumberEnvVariable('MAILDROP_REQUEST_RETRY_COUNT', 4);
    static readonly MAILDROP_MIN_REQUEST_INTERVAL_MS = getNumberEnvVariable('MAILDROP_MIN_REQUEST_INTERVAL_MS', 1000);
    static readonly MAILDROP_LOCK_TIMEOUT_MS = getNumberEnvVariable('MAILDROP_LOCK_TIMEOUT_MS', 120000);
    static readonly MAILDROP_REQUEST_TIMEOUT_MS = getNumberEnvVariable('MAILDROP_REQUEST_TIMEOUT_MS', 30000);
    static readonly YOPMAIL_DOMAIN = process.env.YOPMAIL_DOMAIN || 'yopmail.com';
    static readonly YOPMAIL_REQUEST_RETRY_COUNT = getNumberEnvVariable('YOPMAIL_REQUEST_RETRY_COUNT', 4);
    static readonly YOPMAIL_MIN_REQUEST_INTERVAL_MS = getNumberEnvVariable('YOPMAIL_MIN_REQUEST_INTERVAL_MS', 2500);
    static readonly YOPMAIL_LOCK_TIMEOUT_MS = getNumberEnvVariable('YOPMAIL_LOCK_TIMEOUT_MS', 120000);
    // Mailinator Configuration
    static readonly MAILINATOR_API_TOKEN = process.env.MAILINATOR_API_TOKEN;
    static readonly MAILINATOR_DOMAIN = process.env.MAILINATOR_DOMAIN || 'public'; // 'public' or private domain like 'myteam.testinator.com'
    static readonly MAILINATOR_API_BASE_URL = "https://mailinator.com/api/v2";


    // User Credentials (environment-specific)
    static readonly SUPER_ADMIN_LOGIN_EMAIL = getEnvVariable('SUPER_ADMIN_USER_EMAIL');
    static readonly SUPER_ADMIN_LOGIN_PASSWORD = getEnvVariable('SUPER_ADMIN_USER_PASSWORD');
    static readonly SUPER_ADMIN_LOGIN_USERNAME = getEnvVariable('SUPER_ADMIN_USER_NAME');

    static readonly SCHOOL_ADMIN_LOGIN_EMAIL = getEnvVariable('SCHOOL_ADMIN_USER_EMAIL');
    static readonly SCHOOL_ADMIN_LOGIN_PASSWORD = getEnvVariable('SCHOOL_ADMIN_USER_PASSWORD');
    static readonly SCHOOL_ADMIN_LOGIN_USERNAME = getEnvVariable('SCHOOL_ADMIN_USER_NAME');

    static readonly TEACHER_LOGIN_EMAIL = getEnvVariable('TEACHER_USER_EMAIL');
    static readonly TEACHER_LOGIN_PASSWORD = getEnvVariable('TEACHER_USER_PASSWORD');
    static readonly TEACHER_LOGIN_USERNAME = getEnvVariable('TEACHER_USER_NAME');

    static readonly STUDENT_LOGIN_EMAIL = getEnvVariable('STUDENT_USER_EMAIL');
    static readonly STUDENT_LOGIN_PASSWORD = getEnvVariable('STUDENT_USER_PASSWORD');
    static readonly STUDENT_LOGIN_USERNAME = getEnvVariable('STUDENT_USER_NAME');

    static readonly ENVIRONMENT = ENVIRONMENT;

    // App URLs based on environment and user type
    static readonly SUPER_ADMIN_BASE_URL = getEnvVariable('SUPER_ADMIN_BASE_URL') || '';
    static readonly SCHOOL_ADMIN_BASE_URL = getEnvVariable('SCHOOL_ADMIN_BASE_URL') || '';
    static readonly TEACHER_BASE_URL = getEnvVariable('TEACHER_BASE_URL') || '';
    static readonly STUDENT_BASE_URL = getEnvVariable('STUDENT_BASE_URL') || '';
    static readonly WEB_BASE_URL = getEnvVariable('WEB_BASE_URL') || '';
    static readonly API_BASE_URL = getEnvVariable('API_BASE_URL') || '';

    static AUTH_TOKEN: string = '';
    static AUTH_TOKEN_TIMESTAMP: any = null;

    // Prefixes used to identify automation-generated schools for teardown cleanup
    static readonly AUTO_SCHOOL_NAME_PREFIX = 'AUTOTEST ';
    static readonly AUTO_SCHOOL_EMAIL_PREFIX = 'autotest_';

    // Database credentials
    static readonly DB_HOST = process.env.DATABASE_HOST || '';
    static readonly DB_PORT = parseInt(process.env.DATABASE_PORT || '5432', 10);
    static readonly DB_NAME = process.env.DATABASE_NAME || '';
    static readonly DB_USER = process.env.DATABASE_USER || '';
    static readonly DB_PASS = process.env.DATABASE_PASS || '';
}
