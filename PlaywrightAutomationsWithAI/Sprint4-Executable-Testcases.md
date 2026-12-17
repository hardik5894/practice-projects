# Sprint 4 Executable Test Cases

## Acceptance Criteria Summary

- School Admin first login must land on the Select Course screen only.
- School Admin cannot access other modules until a course request is submitted.
- Course List must show course cards with name, grades, and chapter count.
- Course Details must show course name, description, chapters count, grades, and purchase links.
- Purchase buttons must redirect to the admin-provided URLs.
- Chapter Details must show chapter metadata and a view details option.
- School Admin can select 1, 2, or 4 years and submit a request.
- Request submission must show a confirmation pop-up and send an email notification.
- Submitted requests appear in My Courses with status requested, approved, or rejected.
- Course access is granted only after the Super Admin grants access, and revoked access disables chapter actions.
- School Admin can request the same course multiple times.
- My Courses list must show request details and allow viewing full course request data.
- Notification must occur 3 months before expiry and after expiry.
- Super Admin must manage course requests, grant/revoke access, and download invoices.
- Manage Teacher must support list, import, export, create, edit, view, activate/inactivate, and assign classroom behavior.
- Teacher Learning must support chapter selection, teacher progress list, lesson/activity view, carousel media, and downloadable content.

---

## Test Case Table Format

Columns:
- Testcase ID
- Module
- Description
- Precondition
- Steps
- Test Data
- Expected Result

---

## School Admin: Login and First-Time Select Course

| Testcase ID | Module | Description | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|---|
| TC_S4_001 | School Admin Login | Verify School Admin can open the login page and see login form fields | User has School Admin URL | 1. Open School Admin login URL<br>2. Verify email input is visible<br>3. Verify password input is visible<br>4. Verify Login button is visible | N/A | Login page displays Email, Password and Login button | 
| TC_S4_002 | Select Course | Verify first-time School Admin login lands on Select Course only | Valid School Admin credentials<br>No prior course requests exist | 1. Login with School Admin credentials<br>2. Observe landing screen | School Admin email/password | School Admin lands on Select Course screen; no other modules visible |
| TC_S4_003 | Select Course | Verify navigation menu is hidden before course request submission | School Admin logged in first time | 1. Login as School Admin<br>2. Check left navigation menu or top module navigation | N/A | Navigation menu is hidden or disabled until request submission |
| TC_S4_004 | Select Course | Verify direct URL access to other modules is blocked before course request | School Admin first login | 1. Enter direct URL for My Courses or Manage Teacher<br>2. Press Enter | URL of another module | User is redirected back to Select Course screen |
| TC_S4_005 | Select Course | Verify Select Course screen persists after browser refresh | School Admin first login on Select Course | 1. Refresh browser while on Select Course page | N/A | User remains on Select Course screen |
| TC_S4_006 | Select Course | Verify Select Course screen persists after logout and re-login | School Admin first login | 1. Logout<br>2. Login again | Valid School Admin credentials | Select Course screen is shown again |

---

## School Admin: Course List and Course Details

| Testcase ID | Module | Description | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|---|
| TC_S4_007 | Course List | Verify all available course cards display name, grades, and chapter count | Course List available in School Admin | 1. Navigate to Course List<br>2. Observe course cards | N/A | Each card shows Course Name, Grades text, Chapters count |
| TC_S4_008 | Course List | Verify course card shows course name correctly | Course List visible | 1. Open Course List<br>2. Check card names | N/A | Course names match expected data |
| TC_S4_009 | Course List | Verify course card shows grades text correctly | Course List visible | 1. Open Course List<br>2. Check grades text on each card | N/A | Grades text matches backend/course data |
| TC_S4_010 | Course List | Verify course card shows number of chapters | Course List visible | 1. Open Course List<br>2. Check chapter count on each card | N/A | Chapter count shown correctly on each card |
| TC_S4_011 | Course Details | Verify clicking course card opens course details view | Course List visible | 1. Click on a course card | N/A | Course details page opens |
| TC_S4_012 | Course Details | Verify course details display name, description, chapters count, grades, and purchase buttons | Course details page open | 1. View course details page | N/A | Name, description, grades, chapters count, Sphero and Amazon buttons are visible |
| TC_S4_013 | Course Details | Verify Sphero button redirects to configured URL in a new tab | Course details page open with valid Sphero URL | 1. Click Sphero button | Sphero purchase URL | New tab opens to the configured URL |
| TC_S4_014 | Course Details | Verify Amazon button redirects to configured URL in a new tab | Course details page open with valid Amazon URL | 1. Click Amazon button | Amazon purchase URL | New tab opens to the configured URL |
| TC_S4_015 | Course Details | Verify error message appears when Sphero URL is missing | Course details page with missing Sphero URL | 1. Click Sphero button | N/A | Validation message displayed |
| TC_S4_016 | Course Details | Verify error message appears when Amazon URL is missing | Course details page with missing Amazon URL | 1. Click Amazon button | N/A | Validation message displayed |
| TC_S4_017 | Course Details | Verify chapter list is displayed under course details | Course details page open | 1. Scroll to chapters section | N/A | All chapters are listed |
| TC_S4_018 | Course Details | Verify handling of no chapters in course details | Course with no chapters | 1. Open course details | N/A | Message “No chapters available” displayed |
| TC_S4_019 | Course Details | Verify course details show chapter count matching backend | Course details page open | 1. View chapter count | N/A | Chapter count matches expected data |

---

## School Admin: Request Access and My Courses

| Testcase ID | Module | Description | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|---|
| TC_S4_020 | Request Course | Verify duration options 1, 2, and 4 years are displayed | Course details page open | 1. View duration options | N/A | Options 1 Year, 2 Years, 4 Years are visible |
| TC_S4_021 | Request Course | Verify user can select 1-year duration | Course details page open | 1. Select 1 Year option | 1 Year | 1 Year option is selected |
| TC_S4_022 | Request Course | Verify user can select 2-year duration | Course details page open | 1. Select 2 Years option | 2 Years | 2 Years option is selected |
| TC_S4_023 | Request Course | Verify user can select 4-year duration | Course details page open | 1. Select 4 Years option | 4 Years | 4 Years option is selected |
| TC_S4_024 | Request Course | Verify only one duration is selectable at a time | Course details page open | 1. Select 1 Year<br>2. Select 2 Years | N/A | Only latest selected option remains active |
| TC_S4_025 | Request Course | Verify Submit Request button enables after selecting duration | Course details page open | 1. Select duration | 1 Year | Submit Request button becomes enabled |
| TC_S4_026 | Request Course | Verify confirmation popup appears on submitting request | Duration selected | 1. Click Submit Request | N/A | Confirmation popup displayed |
| TC_S4_027 | Request Course | Verify popup shows selected course name | Confirmation popup visible | 1. Read popup content | Course: Kindergarten | Popup shows correct course name |
| TC_S4_028 | Request Course | Verify popup shows selected duration | Confirmation popup visible | 1. Read popup content | 1 Year | Popup shows selected duration |
| TC_S4_029 | Request Course | Verify request submission creates entry in My Courses | Request submitted | 1. Navigate to My Courses | N/A | Requested course appears in My Courses list |
| TC_S4_030 | Request Course | Verify request status is shown as Requested after submission | My Courses list open | 1. Observe status column | N/A | Status shows Requested |
| TC_S4_031 | Request Course | Verify School Admin receives request notification email | Request submitted | 1. Check registered email inbox | N/A | Email received with request acknowledgement |
| TC_S4_032 | Request Course | Verify no further actions are possible on submitted request | Request submitted | 1. Try to edit or delete request | N/A | No edit actions available |
| TC_S4_033 | Request Course | Verify same course can be requested again after rejection | Course previously rejected | 1. Submit request again for same course | N/A | New request is created |

---

## School Admin: My Courses and Expiry Behavior

| Testcase ID | Module | Description | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|---|
| TC_S4_034 | My Courses | Verify My Courses list shows requested courses | At least one request exists | 1. Open My Courses | N/A | All requested courses are listed |
| TC_S4_035 | My Courses | Verify My Courses list displays required columns | My Courses page open | 1. Observe table headers | N/A | Columns show Course Name, Chapters, Grades, Years, Status, Expiration Date |
| TC_S4_036 | My Courses | Verify clicking a requested course opens course details view | My Courses list open | 1. Click on a requested course | N/A | Course details view opens |
| TC_S4_037 | My Courses | Verify course details show all expected request fields | Requested course open | 1. View course details | N/A | Name, description, chapters, grades, years, requested at, status, amount, approved date, expiration date are shown |
| TC_S4_038 | My Courses | Verify purchase buttons show in My Courses course details | My Courses course details open | 1. View buttons | N/A | Sphero and consumables/durables buttons are visible |
| TC_S4_039 | My Courses | Verify chapter detail list shows chapter name, description, thumbnail, and lesson count | My Courses course details open | 1. Scroll to chapter section | N/A | Chapter list shows required metadata |
| TC_S4_040 | My Courses | Verify expiry notification appears 3 months prior | Access granted course nearing expiry | 1. Observe notification state | N/A | School Admin is notified 3 months before expiry |
| TC_S4_041 | My Courses | Verify access revocation disables chapter actions after expiry | Expired access request | 1. Open course chapter list | N/A | Chapters are disabled and student/teacher actions unavailable |

---

## Super Admin: Manage Course Requests

| Testcase ID | Module | Description | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|---|
| TC_S4_042 | Manage Course Request | Verify Super Admin can view all course requests list | Super Admin logged in | 1. Open Manage Course Request page | N/A | All requests listed with Request ID, School Name, HOD Name, District, Course Name, Years, Amount, Status, Created On, Expiry Date |
| TC_S4_043 | Manage Course Request | Verify course request detail view shows requester and course details | Request selected | 1. Open request detail | N/A | Requester details and course details displayed |
| TC_S4_044 | Manage Course Request | Verify chapter list is shown in request details | Request detail open | 1. View chapter list | N/A | All chapter names, thumbnails, lessons, activities shown |
| TC_S4_045 | Grant Access | Verify Super Admin can grant access with agreed amount | Requested status request | 1. Click Grant Access<br>2. Enter amount<br>3. Confirm | Amount value | Request updates to Granted; email sent; invoice attached |
| TC_S4_046 | Grant Access | Verify email notification is sent to School Admin after granting access | Access granted | 1. Check School Admin email | N/A | Email received with course request acceptance and invoice attachment |
| TC_S4_047 | Grant Access | Verify expiry date is calculated from grant date + years selected | Access granted | 1. View expiry date | Years selected | Expiry date equals grant date + selected years |
| TC_S4_048 | Download Invoice | Verify invoice can be downloaded when status is Granted or Revoked | Granted/Revoke status request | 1. Click Download Invoice | N/A | Invoice downloads with chapters included |
| TC_S4_049 | Revoke Access | Verify Super Admin can revoke access after granting | Granted request | 1. Click Revoke Access | N/A | Request status changes; school loses chapter access |
| TC_S4_050 | Revoke Access | Verify revoke does not remove chapter access if covered by another granted course | Overlapping chapter courses | 1. Revoke one course access | N/A | Chapter remains available via other granted course |

---

## School Admin: Manage Teacher

| Testcase ID | Module | Description | Precondition | Steps | Test Data | Expected Result |
|---|---|---|---|---|---|---|
| TC_S4_051 | Manage Teacher | Verify Teacher List page loads successfully | School Admin logged in | 1. Open Manage Teacher page | N/A | Teacher list page opens without errors |
| TC_S4_052 | Manage Teacher | Verify teacher list displays required columns | Manage Teacher page open | 1. Observe table headers | N/A | Columns show Full Name, Email, Phone, Status, Last Login, Last Updated |
| TC_S4_053 | Manage Teacher | Verify in-list search filters by teacher name | Teacher list available | 1. Enter teacher name in search box | Partial name | List filters to matching teachers |
| TC_S4_054 | Manage Teacher | Verify in-list search filters by email | Teacher list available | 1. Enter email text | Partial email | List filters matching teachers |
| TC_S4_055 | Manage Teacher | Verify no match search shows no records found | Teacher list available | 1. Enter random invalid text | Random text | “No records found” message displayed |
| TC_S4_056 | Manage Teacher | Verify Export button visibility | Teacher list available | 1. Observe Export button | N/A | Export button is visible |
| TC_S4_057 | Manage Teacher | Verify Export works after selecting rows | Rows selected | 1. Select teachers<br>2. Click Export | N/A | Excel file downloads successfully |
| TC_S4_058 | Manage Teacher | Verify Export is disabled when no rows are selected | No row selected | 1. Click Export | N/A | Export disabled or validation shown |
| TC_S4_059 | Import Teacher | Verify Import option is visible | Manage Teacher page open | 1. Check import controls | N/A | Import teacher option is visible |
| TC_S4_060 | Import Teacher | Verify template download option works | Import modal open | 1. Click View Template | N/A | Excel template downloads |
| TC_S4_061 | Import Teacher | Verify import summary shows after upload | Valid Excel uploaded | 1. Upload file<br>2. Review summary | Valid teacher import file | Import summary is displayed |
| TC_S4_062 | Import Teacher | Verify duplicate or existing email records are skipped | Import file with duplicates/existing emails | 1. Upload file<br>2. Confirm import | Duplicate email file | Existing and duplicate emails are not imported |
| TC_S4_063 | Create Teacher | Verify School Admin can add a new teacher | Manage Teacher page open | 1. Open Add Teacher<br>2. Enter first name, last name, email, phone, profile pic<br>3. Save | Valid teacher data | New teacher is created and invite email sent |
| TC_S4_064 | Create Teacher | Verify checkbox for Google Classroom can be ticked only once | Add Teacher form open | 1. Tick checkbox | N/A | Checkbox cannot be changed after save |
| TC_S4_065 | Create Teacher | Verify email invite is sent for non-Google teacher | Teacher created without Google checkbox | 1. Create teacher | N/A | Onboarding email invite sent to teacher |
| TC_S4_066 | Create Teacher | Verify Google login prompt is sent for Google classroom teacher | Teacher created with Google checkbox | 1. Create teacher | N/A | Teacher is instructed to login via Google |
| TC_S4_067 | Edit Teacher | Verify School Admin can edit teacher details | Teacher exists | 1. Open teacher edit<br>2. Change first name, last name, phone, profile pic<br>3. Save | Updated teacher data | Teacher details updated successfully |
| TC_S4_068 | View Teacher | Verify teacher profile details are visible | Teacher exists | 1. Open teacher view | N/A | First name, last name, email, phone, profile pic, status, last login, last updated are shown |
| TC_S4_069 | Teacher Learning | Verify teacher learning list shows configured chapters and status | Teacher has learning configured | 1. Open Teacher Learning section | N/A | Chapters, score, status, view icon shown |
| TC_S4_070 | Teacher Learning | Verify completed/in-progress/pending status display rules | Teacher learning exists | 1. Review teacher status values | N/A | Status reflects correct progress state |
| TC_S4_071 | View Teacher Learning | Verify lesson details show name, description, and thumbnail | Teacher learning chapter open | 1. Open lesson view | N/A | Lesson name, description, thumbnail visible |
| TC_S4_072 | Activity View | Verify activity question, options, media, and teacher answer are shown | Activity available | 1. Open activity detail | N/A | Question, options, media, and answer status are displayed |
| TC_S4_073 | Carousel Media | Verify image/video carousel works in learning detail | Learning detail open | 1. Open media tab | N/A | Images/videos are visible and navigable |
| TC_S4_074 | Downloads | Verify downloadable content can be downloaded | Download content available | 1. Open downloadable content tab<br>2. Download file | N/A | File download starts successfully |

---

## Notes for Automation
- Verify UX validation messages when a required field is empty.
- Confirm navigation and restriction behavior for first-time School Admin users.
- Validate email-triggered workflows using a test mailbox or mail service.
- Use test data from environment-specific credentials and course details.
- Confirm overlap behavior when revoking access and course chapter permissions.

---

## DOM Constants Observed for Login Pages

- School Admin, Super Admin, Teacher, and Student login pages use `<input id="email">`, `<input id="password">`, and `button[type="submit"]`.
- School Admin / Teacher / Student logins also include social login buttons: Continue with Google and Continue with Clever.
- The login pages show an `h2` heading with text `Log In`.
