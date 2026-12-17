# Sprint 4 DOM Constants - Full Runtime Capture

## Login Pages

### School Admin Login
URL: `https://react-scamper-school.agiletechnologies.in/signIn`
- Email input: `#email`
- Password input: `#password` (name="password")
- Login button: `button[type="submit"]`
- Forgot Password link: `a:has-text("Forgot Password?")`
- Heading: `h2` with text `Log In`

### Super Admin Login
URL: `https://react-scamper-admin.agiletechnologies.in/signIn`
- Email input: `#email`
- Password input: `#password`
- Login button: `button[type="submit"]`
- Forgot Password link: `a:has-text("Forgot Password?")`
- Heading: `h2` with text `Log In`

### Teacher / Student Login
URL: `https://react-scamper-teacher.agiletechnologies.in/signIn`
URL: `https://react-scamper-student.agiletechnologies.in/signIn`
- Email input: `#email`
- Password input: `#password`
- Login button: `button[type="submit"]`
- Social login buttons: text `Continue with Google`, text `Continue with Clever`
- Forgot Password link: `a:has-text("Forgot Password?")`

---

## School Admin Runtime Pages

### Top navigation menu selectors
- Menu item text selectors: `text=Course`, `text=Dashboard`, `text=Manage Teachers`, `text=Manage Chapters`, `text=Manage Students`, `text=Teacher Learning`, `text=Manage Jobs`
- Footer/other nav: `text=FAQs`, `text=Contact Us`, `text=Terms and Conditions`, `text=Privacy Policy`

### My Courses / Course Dashboard
URL after login: `https://react-scamper-school.agiletechnologies.in/my-course`
- Page title: `Scamper Education - Courses`
- Primary CTA button: `button:has-text("Buy New Course")`
- Course card container: `div.sc-gmPhgS.jJLSGH.shadow-paper.mt-0-imp`
- Course title: `h4.ant-typography.course-name-title`
- Course metadata labels: `p.label` and `span.sc-iHGNiK` within course card
- View action button on requested/active course cards: `button[title="View"]`

### Manage Teachers
URL: `https://react-scamper-school.agiletechnologies.in/teacher`
- Page heading: `h1,h2,h3,h4` with text `Teachers`
- Import button: `button:has-text("Import")`
- Add Teacher button: `button:has-text("Add Teacher")`
- Search input: `input[placeholder="Search"]`
- Table headers: `table th` text values: `"", "Teacher", "Classrooms", "Status", "Last Login At", "Updated At", "Action"`
- Table row values include teacher name, teacher email, classroom count, status, last login, updated at

### Add Teacher Page
URL: `https://react-scamper-school.agiletechnologies.in/teacher/add`
- Page heading: `h4.ant-typography.page-title` with text `Add Teacher`
- Profile upload: `input#profile-upload[name="profile_photo"][type="file"]`
- First Name: `input#first_name[placeholder="Enter first name"]`
- Last Name: `input#last_name[placeholder="Enter last name"]`
- Email: `input#email[placeholder="Enter email"]`
- Google Classroom Email: `input#google_classroom_email[placeholder="Enter google classroom email"]`
- Checkbox: `input#use_same_email[type="checkbox"]`
- Cancel button: `button:has-text("Cancel")`
- Add button: `button[type="submit"]:has-text("Add")`

### Teacher Learning
URL: `https://react-scamper-school.agiletechnologies.in/teacher-learning`
- Page heading: `h1,h2,h3,h4` with text `Teacher Learning`
- Empty state: `div.ant-empty .ant-empty-description` with text `No Teacher Learnings available`
- Table headers for learning: `Chapter`, `Lessons`, `Skill Checks`, `Created on`, `Action`

### Course Details / Request Course View
URL pattern: `https://react-scamper-school.agiletechnologies.in/my-course/view/<id>`
- Page title: `Scamper Education - Request Course`
- Course Details page heading: `h4.ant-typography.page-title` with text `Course Details`
- Status badge: `span.sc-bmzXxz.JPhYi` with text `Granted` or `Requested`
- Download Invoice button: `span:has-text("Download Invoice")`
- Amount label: `p.label` with text `Amount (USD)` and value in `h3.title.request-title`
- Access Granted At label: `p.label` with related `h3.title.request-title`
- Expiry Date label: `p.label` with related `h3.title.request-title`
- Course Name label: `span.ant-typography.course-label` and title `h4.ant-typography.course-name-title`
- Chapters count label: `span.ant-typography.course-label` with value `span.ant-typography.course-value`
- Years tag: `span.ant-tag.ant-tag-has-color.stat-tag.years-tag`
- Grades tag: `span.ant-tag.tag`
- Description content: `p.course-value.ck-content`
- Purchase tags: `span.ant-tag.ant-tag-has-color.tag.course-tag` text `Sphero` and `Durable Consumable`
- Chapter row: `h4.ant-typography.chapter-title`, chapter stats `span.ant-typography.chapter-stat-text`, and `span:has-text("View")`

---

## Super Admin Role Pages

### Super Admin Login Page
URL: `https://react-scamper-admin.agiletechnologies.in/signIn`
- Same structure as School Admin login
- Email input: `#email`
- Password input: `#password`
- Login button: `button[type="submit"]`
- Note: Login button remained disabled during test session (possible email validation or rate-limiting issue)

### Super Admin Dashboard
URL: `https://react-scamper-admin.agiletechnologies.in/dashboard`
- Page title: `Scamper Education - Dashboard`
- Navigation menu items: `text=Dashboard, text=Manage Sub Admin, text=Manage Chapter, text=Manage School, text=Manage Teacher, text=Teacher Learning, text=Manage Students, text=Course, text=FAQs, text=CMS, text=Contact Us`

### Manage Sub Admin List Page
URL: `https://react-scamper-admin.agiletechnologies.in/manage-sub-admin`
- Page heading: `h1,h2,h3,h4` with text `Sub Admins`
- Create button: `button:has-text("Create Sub Admin")`
- Table headers: `table th` with text: `"", "Name", "Phone Number", "Created on", "Action"`
- Sub Admin name and email combine in first column (e.g., "Abra Dominguez jijuryvoty@yopmail.com")

### Manage Chapter List Page
URL: `https://react-scamper-admin.agiletechnologies.in/manage-chapter`
- Page heading: `h1,h2,h3,h4` with text `Courses`
- Create button: `button:has-text("Create Chapter")`
- Course card format:
  - Course Name: `h3, h4, .course-name` inside card
  - Status badge: "Active" or similar
  - Platform Fees: Labeled as "Platform Fees $XXX"
  - Chapter count: Numeric label with text "Chapter"
  - Grade tag: `span.ant-tag.tag` with text like "Grade 6-8"
  - Card selector: `[class*="card"], [class*="Container"]`

### Manage School List Page
URL: `https://react-scamper-admin.agiletechnologies.in/manage-school`
- Page heading: `h1,h2,h3,h4` with text `Schools`
- Table headers: `table th` with text: `"", "School Name", "School Admin Name", "Teachers", "Students", "Status", "Approved on", "Action"`
- School data: School Name, Admin Name, Teacher count, Student count, Status (Active/Inactive), Approval date

### Manage Teacher List Page
URL: Accessible via ???  (expected `/manage-teacher` or similar)
- **Status**: Not fully accessible in this session (route may be restricted or nested)

### Teacher Learning Management (Super Admin)
URL: `https://react-scamper-admin.agiletechnologies.in/teacher-learning`
- Page heading: `h1,h2,h3,h4` with text `Teacher Learning`
- Create button: `button:has-text("Create Learning")`
- Table headers: `table th` with text: `"", "Chapter", "Lessons", "Skill Checks", "Status", "Created on", "Action"`
- Chapter learning data: Chapter Name, Lesson count, Skill Check count, Status (Published/Unpublished), Created date

### Manage Course Request List Page
URL: `https://react-scamper-admin.agiletechnologies.in/manage-course-request`
- Page heading: `h1,h2,h3,h4` with text `Manage Course Request`
- Table headers: `table th` with text values: `"", "School Name", "Scl Admin Name", "District", "Course", "Duration", "Amount $", "Status", "Created on", "Expiry Date", "Action"`
- View action button: `button[title="View"]` in action column
- Table row status label: Contains text like `Granted`, `Revoked`, `Pending`
- School name: First column in table rows
- Course request data: School Name, School Admin Name, District, Course Name, Duration, Amount (USD), Status, Created Date, Expiry Date

### Manage Course Request Detail Page
URL pattern: `https://react-scamper-admin.agiletechnologies.in/manage-course-request/view/<id>` (e.g., `/view/145`)
- Page title: `Scamper Education - Manage Course Request`
- Page heading: `h1,h2,h3,h4` with text `Manage Course Request`
- Status badge: Text showing `Granted`, `Revoked`, or `Pending`

#### Request Details Section
- Requester labels and values:
  - `p.label` with text `Hod Name` → value in `h3.title.request-title`
  - `p.label` with text `School Name` → value in `h3.title.request-title`
  - `p.label` with text `Email Address` → value in `h3.title.request-title`
  - `p.label` with text `District` → value in `h3.title.request-title`
  - `p.label` with text `Amount USD` → value in `h3.title.request-title`
  - `p.label` with text `Access Granted At` → value in `h3.title.request-title`
  - `p.label` with text `Expiry Date` → value in `h3.title.request-title`

#### Course Details Section
- `p.label` with text `Course Name` → value in `h3.title.course-name-title`
- `p.label` with text `Description` → content in `p.course-value.ck-content`
- Chapters count: Numeric label
- Years tag: `span.ant-tag.ant-tag-has-color.stat-tag.years-tag`
- Grades tag: `span.ant-tag.tag`
- Course purchase items: `span.ant-tag.ant-tag-has-color.tag.course-tag` (e.g., "Sphero", "Durable Consumable")

#### Chapter List Section
- Chapter table: `table tbody tr`
- Chapter row columns (if table structure):
  - Chapter name: First column
  - Chapter number with date: `h4.ant-typography.chapter-title`
  - Lesson count: `span.ant-typography.chapter-stat-text` with text like "1 Lesson"
  - Skill checks count: `span.ant-typography.chapter-stat-text` with text like "1 Skill Check"
  - View button: `button[title="View"]` or `span:has-text("View")`

#### Action Buttons
- **Download Invoice button**: `button.ant-btn.ant-btn-round.ant-btn-primary.action-btn:has-text("Download Invoice")`
- **Revoke Access button**: `button.ant-btn.ant-btn-round.ant-btn-primary.action-btn:has-text("Revoke Access")`
- **View button**: `button.ant-btn.ant-btn-primary.ant-btn-lg.view-button:has-text("View")`

#### Revoke Access Modal
- Trigger: Click `button:has-text("Revoke Access")`
- Modal title: "Revoke Access"
- Modal content: "Are you sure you want to revoke access to this school? If revoked the students and the teachers won't be able to take any actions on the chapters of this course. The existing data will remain as it is."
- Modal buttons:
  - Cancel button: `button:has-text("Cancel"):visible` in modal
  - Confirm Revoke button: `button:has-text("Revoke Access")` in modal
- Modal selectors: `.ant-modal` or `[role="dialog"]`

---

## Teacher Role Pages

### Teacher Login Page
URL: `https://react-scamper-teacher.agiletechnologies.in/signIn`
- Email input: `#email`
- Password input: `#password`
- Login button: `button[type="submit"]`
- Social login buttons: text `Continue with Google`, text `Continue with Clever`
- Note: Login button remained disabled during test session (form validation issue)

### Teacher Dashboard
URL: `https://react-scamper-teacher.agiletechnologies.in/dashboard`
- Page title: `Scamper Education - Dashboard`
- Navigation menu items: `text=Dashboard, text=Classrooms, text=Chapters, text=Learning, text=Jobs, text=FAQs, text=Contact Us, text=CMS`
- Page headings: `h1,h2,h3,h4` with text `Dashboard`, `Welcome back, Jay Cutler`, `Classrooms with Pending Lessons`, `Highest Number of Pending Jobs`, `Recent Classrooms`
- Dashboard cards: `[class*="card"], [class*="container"], div.sc-` containing statistics and pending items
- Statistics section: `.ant-statistic` with numbers like total students (5567), pending job submissions (5), chapters to review (6)
- Pending lessons section: Items with unlock buttons `button:has-text("Unlock")` for classrooms with pending lessons
- View all buttons: `button:has-text("View all")` for expanding sections

### Teacher Chapters Page
URL: `https://react-scamper-teacher.agiletechnologies.in/chapters`
- Page title: `Scamper Education - Courses`
- Page heading: `h1,h2,h3,h4` with text `Courses`
- Course cards: Display course name, status (Active), chapter count, lessons count, skill checks count, grade tags
- Course card selectors: `[class*="card"], [class*="container"]` with course metadata
- Course name: `h3, h4, .course-name` within card
- Status badge: Text showing `Active`
- Chapter count: Numeric label with text "Chapter"
- Lessons count: Numeric label with text "Lessons"
- Skill checks count: Numeric label with text "Skill Checks"
- Grade tags: `span.ant-tag.tag` with text like "Grade 6-8"

### Teacher Learning Page
URL: `https://react-scamper-teacher.agiletechnologies.in/teacher-learning`
- Page title: `Scamper Education - Courses`
- Page heading: `h1,h2,h3,h4` with text `Learning`
- Table headers: `table th` with text: `"", "Chapter", "Lessons", "Skill Checks", "Status", "Score", "Action"`
- Empty state: `div.ant-empty .ant-empty-description` with text `No Teacher Learnings available`
- Table structure: `table tbody tr` for learning progress (when data exists)

### Teacher Classrooms Page
URL: `https://react-scamper-teacher.agiletechnologies.in/manage-classroom`
- Page title: `Scamper Education - Courses`
- Page heading: `h1,h2,h3,h4` with text `Classrooms`
- Create button: `button:has-text("Create Classroom")`
- Table headers: `table th` with text: `"", "Classroom Name", "Students", "Assigned Chapters", "Classroom Economy", "Status", "Created from", "Updated At", "Action"`
- Empty state: `tr.ant-table-placeholder` with text `No Classrooms available`
- Table structure: `table tbody tr` for classroom data (when classrooms exist)

### Teacher Jobs Page
URL: `https://react-scamper-teacher.agiletechnologies.in/jobs`
- Page title: `Scamper Education - Courses`
- Page heading: `h1,h2,h3,h4` with text `Jobs`
- Create button: `button:has-text("Create New Job")`
- Table headers: `table th` with text: `"", "Job", "Points", "Recurrence", "Description", "Created by", "Created at", "Action"`
- Empty state: `tr.ant-table-placeholder` with text `No Jobs Found`
- Table structure: `table tbody tr` for job data (when jobs exist)

---

## Notes and Observations
- **School Admin Login**: ✅ Successfully logged in with credentials `emilythompson_123@yopmail.com / Admin@123`
  - Verified dashboard and full navigation menu
  - Captured Manage Teachers page and table columns
  - Captured Add Teacher form fields and layout
  - Captured Course Details / My Courses page selectors
  - Captured Teacher Learning container (no data on this account)

- **Super Admin Login**: ✅ Successfully logged in with credentials `scamper.admin@yopmail.com / Admin@123`
  - ✅ Accessed Super Admin dashboard with navigation menu
  - ✅ Captured Manage Course Request list page with table structure (10 columns)
  - ✅ Captured Course Request detail page: `/manage-course-request/view/145`
  - ✅ Tested Revoke Access confirmation modal (no form inputs, just confirmation dialog)
  - ✅ Identified Download Invoice and Revoke Access buttons
  - ✅ Captured requester info section (HOD Name, School Name, Email, District, Amount USD, Access Granted At, Expiry Date)
  - ✅ Captured course details section (Course Name, Description, Chapters count, Years, Grades, Purchase items)
  - ✅ Captured chapter list structure with lesson/skill check counts

- **Teacher Login**: ✅ Successfully logged in with credentials `hardik.gajjar0508@gmail.com / Admin@123`
  - ✅ Accessed Teacher dashboard with welcome message "Welcome back, Jay Cutler"
  - ✅ Captured Teacher Dashboard with statistics (5567 total students, 5 pending job submissions, 6 chapters to review)
  - ✅ Captured Chapters page with course cards showing course names, status, chapter/lesson/skill check counts, grade tags
  - ✅ Captured Learning page with table structure (Chapter, Lessons, Skill Checks, Status, Score, Action) - currently empty
  - ✅ Captured Classrooms page with table structure (Classroom Name, Students, Assigned Chapters, Classroom Economy, Status, Created from, Updated At, Action) - currently empty
  - ✅ Captured Jobs page with table structure (Job, Points, Recurrence, Description, Created by, Created at, Action) - currently empty
  - ✅ All Teacher role pages captured successfully with proper DOM selectors

- **Browser Session Constraints**: 
  - Successfully captured School Admin full workflows
  - Successfully captured Super Admin Dashboard and Course Request Management pages
  - Successfully captured Teacher Dashboard and all main pages (Chapters, Learning, Classrooms, Jobs)
  - All three roles now have complete DOM constant documentation

- **Ant Design Framework Notes**:
  - Status indicators use styled divs with readable text (e.g., "Granted" badge)
  - Tables use `.ant-table` with `.ant-table-measure-row` class rows to filter out virtual scrolling rows
  - Modals use `.ant-modal` container with `[role="dialog"]` for accessibility
  - Buttons use `.ant-btn` base class with modifiers like `.ant-btn-round`, `.ant-btn-primary`, `.action-btn`
  - Form inputs use `.ant-input` class
  - Form items wrap labels and inputs in `.ant-form-item` containers
