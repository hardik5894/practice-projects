# Sprint 4 DOM Constants

## Notes
- I inspected the login entry pages for the Scamper apps using browser automation.
- The internal Sprint 4 pages behind login could not be reached because the login form remains disabled on the School Admin page in this session.
- The following constants are from the accessible login pages.

## 1. Super Admin Login Page
URL: `https://react-scamper-admin.agiletechnologies.in/signIn`

### Inputs
- `#email` — text input for registered email
- `#password` — password input for password

### Buttons
- `button[type="submit"]` — Login button
  - class: `ant-btn ant-btn-primary ant-btn-lg ant-btn-loading ant-btn-block border-md pt-12 pb-12`

### Links
- `a` with text `Forgot Password?`

### Headings
- `h2` with text `Log In`

## 2. School Admin Login Page
URL: `https://react-scamper-school.agiletechnologies.in/signIn`

### Inputs
- `#email` — text input for registered email
- `#password` — password input for password

### Buttons
- `button[type="submit"]` — Login button
- `button` with text `Continue with Google`
- `button` with text `Continue with Clever`

### Links
- `a` with text `Forgot Password?`

### Headings
- `h2` with text `Log In`

## 3. Teacher Login Page
URL: `https://react-scamper-teacher.agiletechnologies.in/signIn`

### Inputs
- `#email` — text input for registered email
- `#password` — password input for password

### Buttons
- `button[type="submit"]` — Login button
- `button` with text `Continue with Google`
- `button` with text `Continue with Clever`

### Links
- `a` with text `Forgot Password?`

### Headings
- `h2` with text `Log In`

## 4. Student Login Page
URL: `https://react-scamper-student.agiletechnologies.in/signIn`

### Inputs
- `#email` — text input for registered email
- `#password` — password input for password

### Buttons
- `button[type="submit"]` — Login button
- `button` with text `Continue with Google`
- `button` with text `Continue with Clever`

### Links
- `a` with text `Forgot Password?`

### Headings
- `h2` with text `Log In`

## Limitations
- The app pages behind login were not navigated in this session due to login state issues.
- To capture internal Sprint 4 page constants, a valid login flow will be needed and the login form behavior should be confirmed.
