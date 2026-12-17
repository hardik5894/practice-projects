# Sprint-3 Test Cases

## Super Admin Role - Test Cases

### 1. Manage Course

#### Verify fixed list of courses is displayed for Super Admin
- **Module:** Manage Course
- **Description:** Verify fixed list of courses is displayed for Super Admin
- **Precondition:** Super Admin is logged in
- **Steps:**
  1. Navigate to Admin dashboard
  2. Open Manage Course module
  3. Observe the course list
- **Test Data:** N/A
- **Expected Result:** All backend-configured courses are displayed and no add button is available

#### Verify course list displays Title and number of Chapters correctly
- **Module:** Manage Course
- **Description:** Verify course list displays Title and number of Chapters correctly
- **Precondition:** Courses exist with chapters
- **Steps:**
  1. Open Manage Course list
  2. Observe columns
- **Test Data:** N/A
- **Expected Result:** Each course shows correct title and chapter count

#### Verify View Course page loads all course details
- **Module:** Manage Course
- **Description:** Verify View Course page loads all course details
- **Precondition:** Course exists
- **Steps:**
  1. Click View on a course
- **Test Data:** N/A
- **Expected Result:** Title, description, grades, chapters, URLs visible

#### Verify chapters list shows name, description, thumbnail, lesson count
- **Module:** Manage Course
- **Description:** Verify chapters list shows name, description, thumbnail, lesson count
- **Precondition:** Course has chapters
- **Steps:**
  1. Open course view page
- **Test Data:** N/A
- **Expected Result:** All published chapter details displayed correctly

#### Verify clicking chapter view redirects to Chapter detail
- **Module:** Manage Course
- **Description:** Verify clicking chapter view redirects to Chapter detail
- **Precondition:** Chapter exists
- **Steps:**
  1. Click View on chapter
- **Test Data:** N/A
- **Expected Result:** User redirected to chapter detail page

#### Verify Edit button visible only to Super Admin
- **Module:** Manage Course
- **Description:** Verify Edit button visible only to Super Admin
- **Precondition:** School Admin logged in
- **Steps:**
  1. Open course view
- **Test Data:** N/A
- **Expected Result:** Edit option hidden for School Admin

#### Verify Super Admin can edit course name
- **Module:** Manage Course
- **Description:** Verify Super Admin can edit course name
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Edit course name
  2. Save
- **Test Data:** Name: "STEM Basics"
- **Expected Result:** Updated name saved successfully

#### Verify course name is mandatory
- **Module:** Manage Course
- **Description:** Verify course name is mandatory
- **Precondition:** Super Admin editing course
- **Steps:**
  1. Clear course name
  2. Save
- **Test Data:** Empty
- **Expected Result:** Mandatory field error displayed

#### Verify max length validation for course name
- **Module:** Manage Course
- **Description:** Verify max length validation for course name
- **Precondition:** Editing course
- **Steps:**
  1. Enter 256 char name
  2. Save
- **Test Data:** 256 characters
- **Expected Result:** Length validation error shown

#### Verify grades field allows text input
- **Module:** Manage Course
- **Description:** Verify grades field allows text input
- **Precondition:** Editing course
- **Steps:**
  1. Enter grades text
  2. Save
- **Test Data:** Grade 6–8
- **Expected Result:** Grades saved successfully

#### Verify Sphero URL accepts valid URL
- **Module:** Manage Course
- **Description:** Verify Sphero URL accepts valid URL
- **Precondition:** Editing course
- **Steps:**
  1. Enter valid URL
- **Test Data:** https://sphero.com
- **Expected Result:** URL saved successfully

#### Verify invalid URL validation for Sphero
- **Module:** Manage Course
- **Description:** Verify invalid URL validation for Sphero
- **Precondition:** Editing course
- **Steps:**
  1. Enter invalid URL
- **Test Data:** sphero123
- **Expected Result:** Proper URL validation error

#### Verify Durable Consumables URL validation
- **Module:** Manage Course
- **Description:** Verify Durable Consumables URL validation
- **Precondition:** Editing course
- **Steps:**
  1. Enter invalid URL
- **Test Data:** www.test
- **Expected Result:** Validation message displayed

#### Verify Activate option visible for inactive course
- **Module:** Manage Course
- **Description:** Verify Activate option visible for inactive course
- **Precondition:** Course inactive
- **Steps:**
  1. Open course list
- **Test Data:** N/A
- **Expected Result:** Activate button visible

#### Verify Super Admin can activate inactive course
- **Module:** Manage Course
- **Description:** Verify Super Admin can activate inactive course
- **Precondition:** Inactive course
- **Steps:**
  1. Click Activate
- **Test Data:** N/A
- **Expected Result:** Course activated successfully

#### Verify activated course visible to School Admin
- **Module:** Manage Course
- **Description:** Verify activated course visible to School Admin
- **Precondition:** Course activated
- **Steps:**
  1. Login as School Admin
- **Test Data:** N/A
- **Expected Result:** Course appears in list

#### Verify course cannot be inactivated if assigned to School Admin
- **Module:** Manage Course
- **Description:** Verify course cannot be inactivated if assigned to School Admin
- **Precondition:** Course assigned
- **Steps:**
  1. Click Inactivate
- **Test Data:** N/A
- **Expected Result:** Restriction error message displayed

#### Verify proper error message when inactivation blocked
- **Module:** Manage Course
- **Description:** Verify proper error message when inactivation blocked
- **Precondition:** Course assigned
- **Steps:**
  1. Try inactivate
- **Test Data:** N/A
- **Expected Result:** Clear business rule message shown

#### Verify Inactivate button disables on confirmation
- **Module:** Manage Course
- **Description:** Verify Inactivate button disables on confirmation
- **Precondition:** Course eligible
- **Steps:**
  1. Confirm inactivation
- **Test Data:** N/A
- **Expected Result:** Course status updated to inactive

#### Verify inactive course not shown to school users
- **Module:** Manage Course
- **Description:** Verify inactive course not shown to school users
- **Precondition:** Course inactive
- **Steps:**
  1. Login as School Admin
- **Test Data:** N/A
- **Expected Result:** Course not visible

#### Verify course list pagination works
- **Module:** Manage Course
- **Description:** Verify course list pagination works
- **Precondition:** >10 courses
- **Steps:**
  1. Navigate pages
- **Test Data:** N/A
- **Expected Result:** Data loads correctly

#### Verify no-edit option for chapter count
- **Module:** Manage Course
- **Description:** Verify no-edit option for chapter count
- **Precondition:** Editing course
- **Steps:**
  1. Attempt to edit chapter count
- **Test Data:** N/A
- **Expected Result:** Field is read-only

#### Verify unsaved changes not saved by navigating away
- **Module:** Manage Course
- **Description:** Verify unsaved changes not saved by navigating away
- **Precondition:** Editing course
- **Steps:**
  1. Modify field
  2. Navigate away
- **Test Data:** N/A
- **Expected Result:** Changes not saved

#### Verify success message after update
- **Module:** Manage Course
- **Description:** Verify success message after update
- **Precondition:** Editing course
- **Steps:**
  1. Save valid changes
- **Test Data:** N/A
- **Expected Result:** Success toast displayed

#### Verify UI alignment of course table
- **Module:** Manage Course
- **Description:** Verify UI alignment of course table
- **Precondition:** Course list page
- **Steps:**
  1. Observe UI
- **Test Data:** N/A
- **Expected Result:** Proper alignment, no overlap

#### Verify thumbnail image loads correctly
- **Module:** Manage Course
- **Description:** Verify thumbnail image loads correctly
- **Precondition:** Chapter has image
- **Steps:**
  1. View chapter list
- **Test Data:** N/A
- **Expected Result:** Image loads without distortion

#### Verify fallback image for missing thumbnail
- **Module:** Manage Course
- **Description:** Verify fallback image for missing thumbnail
- **Precondition:** Chapter no image
- **Steps:**
  1. View chapter list
- **Test Data:** N/A
- **Expected Result:** Default placeholder shown

#### Verify browser refresh does not lose data
- **Module:** Manage Course
- **Description:** Verify browser refresh does not lose data
- **Precondition:** Editing course
- **Steps:**
  1. Refresh before save
- **Test Data:** N/A
- **Expected Result:** Data resets safely

#### Verify cancel button discards changes
- **Module:** Manage Course
- **Description:** Verify cancel button discards changes
- **Precondition:** Editing course
- **Steps:**
  1. Click Cancel
- **Test Data:** N/A
- **Expected Result:** Changes not saved

#### Verify role-based access for edit
- **Module:** Manage Course
- **Description:** Verify role-based access for edit
- **Precondition:** School Admin logged in
- **Steps:**
  1. Try open edit via URL
- **Test Data:** N/A
- **Expected Result:** Access denied

#### Verify loading indicator during save
- **Module:** Manage Course
- **Description:** Verify loading indicator during save
- **Precondition:** Slow network
- **Steps:**
  1. Save changes
- **Test Data:** N/A
- **Expected Result:** Loader displayed

#### Verify course data consistency after relogin
- **Module:** Manage Course
- **Description:** Verify course data consistency after relogin
- **Precondition:** Course updated
- **Steps:**
  1. Logout
  2. Login
- **Test Data:** N/A
- **Expected Result:** Updated data visible

#### Verify system handles backend failure gracefully
- **Module:** Manage Course
- **Description:** Verify system handles backend failure gracefully
- **Precondition:** Backend down
- **Steps:**
  1. Load course list
- **Test Data:** N/A
- **Expected Result:** Friendly error message shown

#### Verify course description is mandatory
- **Module:** Manage Course
- **Description:** Verify course description is mandatory
- **Precondition:** Super Admin editing course
- **Steps:**
  1. Clear course description
  2. Save
- **Test Data:** Empty description
- **Expected Result:** Mandatory field error displayed

#### Verify course description max length validation
- **Module:** Manage Course
- **Description:** Verify course description max length validation
- **Precondition:** Editing course
- **Steps:**
  1. Enter description exceeding max length
  2. Save
- **Test Data:** Description > max allowed characters
- **Expected Result:** Length validation error shown

#### Verify course description edit functionality
- **Module:** Manage Course
- **Description:** Verify course description edit functionality
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Edit course description
  2. Save
- **Test Data:** Updated description text
- **Expected Result:** Updated description saved successfully

#### Verify Sphero URL button redirects correctly
- **Module:** Manage Course
- **Description:** Verify Sphero URL button redirects correctly
- **Precondition:** Course has Sphero URL configured
- **Steps:**
  1. View course details
  2. Click Sphero URL button
- **Test Data:** Valid Sphero URL
- **Expected Result:** Redirected to Sphero URL correctly

#### Verify Durables & Consumables URL button redirects correctly
- **Module:** Manage Course
- **Description:** Verify Durables & Consumables URL button redirects correctly
- **Precondition:** Course has Durables & Consumables URL configured
- **Steps:**
  1. View course details
  2. Click Durables & Consumables URL button
- **Test Data:** Valid Durables & Consumables URL
- **Expected Result:** Redirected to URL correctly

#### Verify empty course list message displayed
- **Module:** Manage Course
- **Description:** Verify empty course list message displayed
- **Precondition:** No courses exist in system
- **Steps:**
  1. Navigate to Manage Course
- **Test Data:** N/A
- **Expected Result:** Empty state message displayed

#### Verify course with zero chapters display
- **Module:** Manage Course
- **Description:** Verify course with zero chapters display
- **Precondition:** Course exists with no chapters
- **Steps:**
  1. View course details
- **Test Data:** N/A
- **Expected Result:** Zero chapters displayed correctly, empty chapter list message shown

#### Verify search by course name functionality
- **Module:** Manage Course
- **Description:** Verify search by course name functionality
- **Precondition:** Multiple courses exist
- **Steps:**
  1. Enter course name in search
  2. Observe results
- **Test Data:** Course name
- **Expected Result:** Matching courses displayed

#### Verify search with no results message
- **Module:** Manage Course
- **Description:** Verify search with no results message
- **Precondition:** Courses exist
- **Steps:**
  1. Search for non-existent course name
- **Test Data:** Non-existent course name
- **Expected Result:** No results message displayed

#### Verify course name with special characters
- **Module:** Manage Course
- **Description:** Verify course name with special characters
- **Precondition:** Editing course
- **Steps:**
  1. Enter course name with special characters
  2. Save
- **Test Data:** Course name with special chars (e.g., "STEM & Robotics 2024!")
- **Expected Result:** Course name saved successfully

#### Verify course name XSS prevention
- **Module:** Manage Course
- **Description:** Verify course name XSS prevention
- **Precondition:** Editing course
- **Steps:**
  1. Enter course name with HTML tags
  2. Save
  3. View course
- **Test Data:** Course name with HTML tags (e.g., "<script>alert('XSS')</script>")
- **Expected Result:** HTML tags sanitized, not executed

---

### 2. FAQ Category Management

#### Verify FAQ Category list page loads with existing categories
- **Module:** FAQ Category Management
- **Description:** Verify FAQ Category list page loads with existing categories
- **Precondition:** Super Admin is logged in
- **Steps:**
  1. Login as Super Admin
  2. Navigate to FAQ Category Management
- **Test Data:** N/A
- **Expected Result:** List of all FAQ categories displayed with name and actions

#### Verify Add New Category button visibility
- **Module:** FAQ Category Management
- **Description:** Verify Add New Category button visibility
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Open FAQ Category list
- **Test Data:** N/A
- **Expected Result:** Add New Category button visible

#### Verify new FAQ Category can be added with valid data
- **Module:** FAQ Category Management
- **Description:** Verify new FAQ Category can be added with valid data
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Click Add New Category
  2. Enter valid name
  3. Save
- **Test Data:** Category Name: Robotics
- **Expected Result:** Category created successfully

#### Verify category name field is mandatory
- **Module:** FAQ Category Management
- **Description:** Verify category name field is mandatory
- **Precondition:** Adding category
- **Steps:**
  1. Leave name empty
  2. Save
- **Test Data:** Empty
- **Expected Result:** Mandatory validation message shown

#### Verify max length handle gracefully for category name
- **Module:** FAQ Category Management
- **Description:** Verify max length handle gracefully for category name
- **Precondition:** Adding category
- **Steps:**
  1. Enter >150 characters
- **Test Data:** 151 chars
- **Expected Result:** Length validation error shown

#### Verify duplicate category name is not allowed
- **Module:** FAQ Category Management
- **Description:** Verify duplicate category name is not allowed
- **Precondition:** Category exists
- **Steps:**
  1. Add category with same name
- **Test Data:** Robotics
- **Expected Result:** Duplicate name error message shown

#### Verify category name trims leading/trailing spaces
- **Module:** FAQ Category Management
- **Description:** Verify category name trims leading/trailing spaces
- **Precondition:** Adding category
- **Steps:**
  1. Enter name with spaces
  2. Save
- **Test Data:** "  AI  "
- **Expected Result:** Category saved without extra spaces

#### Verify Edit option visible for each category
- **Module:** FAQ Category Management
- **Description:** Verify Edit option visible for each category
- **Precondition:** Category exists
- **Steps:**
  1. Observe category row
- **Test Data:** N/A
- **Expected Result:** Edit option visible

#### Verify Super Admin can edit FAQ category name
- **Module:** FAQ Category Management
- **Description:** Verify Super Admin can edit FAQ category name
- **Precondition:** Category exists
- **Steps:**
  1. Click Edit
  2. Update name
  3. Save
- **Test Data:** Updated name
- **Expected Result:** Category updated successfully

#### Verify cancel edit does not save changes
- **Module:** FAQ Category Management
- **Description:** Verify cancel edit does not save changes
- **Precondition:** Editing category
- **Steps:**
  1. Modify name
  2. Click Cancel
- **Test Data:** N/A
- **Expected Result:** Original data retained

#### Verify delete option visibility
- **Module:** FAQ Category Management
- **Description:** Verify delete option visibility
- **Precondition:** Category exists
- **Steps:**
  1. Observe category row
- **Test Data:** N/A
- **Expected Result:** Delete icon visible

#### Verify category without FAQs can be deleted
- **Module:** FAQ Category Management
- **Description:** Verify category without FAQs can be deleted
- **Precondition:** Category empty
- **Steps:**
  1. Click Delete
  2. Confirm
- **Test Data:** N/A
- **Expected Result:** Category deleted successfully

#### Verify category with FAQs cannot be deleted
- **Module:** FAQ Category Management
- **Description:** Verify category with FAQs cannot be deleted
- **Precondition:** Category has FAQs
- **Steps:**
  1. Click Delete
- **Test Data:** N/A
- **Expected Result:** Restriction message displayed with clear dependency error

#### Verify delete confirmation modal content
- **Module:** FAQ Category Management
- **Description:** Verify delete confirmation modal content
- **Precondition:** Category exists
- **Steps:**
  1. Click Delete
- **Test Data:** N/A
- **Expected Result:** Confirmation modal displayed correctly

#### Verify category list refresh after add
- **Module:** FAQ Category Management
- **Description:** Verify category list refresh after add
- **Precondition:** Category added
- **Steps:**
  1. Save category
- **Test Data:** N/A
- **Expected Result:** List refreshes with new entry

#### Verify category list refresh after edit
- **Module:** FAQ Category Management
- **Description:** Verify category list refresh after edit
- **Precondition:** Category edited
- **Steps:**
  1. Save changes
- **Test Data:** N/A
- **Expected Result:** Updated name reflected immediately

#### Verify category list refresh after delete
- **Module:** FAQ Category Management
- **Description:** Verify category list refresh after delete
- **Precondition:** Category deleted
- **Steps:**
  1. Confirm delete
- **Test Data:** N/A
- **Expected Result:** Category removed from list

#### Verify search by category name
- **Module:** FAQ Category Management
- **Description:** Verify search by category name
- **Precondition:** Categories exist
- **Steps:**
  1. Enter keyword in search
- **Test Data:** AI
- **Expected Result:** Matching categories shown

#### Verify search with no results message
- **Module:** FAQ Category Management
- **Description:** Verify search with no results message
- **Precondition:** No match
- **Steps:**
  1. Search random text
- **Test Data:** XYZ
- **Expected Result:** No records message shown

#### Verify pagination for large category list
- **Module:** FAQ Category Management
- **Description:** Verify pagination for large category list
- **Precondition:** >10 categories
- **Steps:**
  1. Navigate pages
- **Test Data:** N/A
- **Expected Result:** Pagination works correctly

#### Verify UI alignment of category table
- **Module:** FAQ Category Management
- **Description:** Verify UI alignment of category table
- **Precondition:** Category list page
- **Steps:**
  1. Observe UI
- **Test Data:** N/A
- **Expected Result:** Proper alignment and spacing

#### Verify font style and size consistency
- **Module:** FAQ Category Management
- **Description:** Verify font style and size consistency
- **Precondition:** Category page
- **Steps:**
  1. Observe text
- **Test Data:** N/A
- **Expected Result:** Fonts match design standards

#### Verify error toast color and icon
- **Module:** FAQ Category Management
- **Description:** Verify error toast color and icon
- **Precondition:** Validation failure
- **Steps:**
  1. Trigger error
- **Test Data:** N/A
- **Expected Result:** Red toast with error icon displayed

#### Verify success toast after add/edit
- **Module:** FAQ Category Management
- **Description:** Verify success toast after add/edit
- **Precondition:** Successful action
- **Steps:**
  1. Save valid data
- **Test Data:** N/A
- **Expected Result:** Green success message displayed

#### Verify loader displayed during save
- **Module:** FAQ Category Management
- **Description:** Verify loader displayed during save
- **Precondition:** Slow network
- **Steps:**
  1. Save category
- **Test Data:** N/A
- **Expected Result:** Loader shown until response

#### Verify category page reload retains data
- **Module:** FAQ Category Management
- **Description:** Verify category page reload retains data
- **Precondition:** Categories exist
- **Steps:**
  1. Refresh page
- **Test Data:** N/A
- **Expected Result:** Data retained

#### Verify unauthorized access blocked
- **Module:** FAQ Category Management
- **Description:** Verify unauthorized access blocked
- **Precondition:** Non-admin logged in
- **Steps:**
  1. Access category URL
- **Test Data:** N/A
- **Expected Result:** Access denied

#### Verify graceful handling of backend error
- **Module:** FAQ Category Management
- **Description:** Verify graceful handling of backend error
- **Precondition:** API failure
- **Steps:**
  1. Open category list
- **Test Data:** N/A
- **Expected Result:** Friendly error message shown

#### Verify empty category list message displayed
- **Module:** FAQ Category Management
- **Description:** Verify empty category list message displayed
- **Precondition:** No categories exist
- **Steps:**
  1. Navigate to FAQ Category Management
- **Test Data:** N/A
- **Expected Result:** Empty state message displayed

#### Verify category name with only spaces is rejected
- **Module:** FAQ Category Management
- **Description:** Verify category name with only spaces is rejected
- **Precondition:** Adding category
- **Steps:**
  1. Enter only spaces as category name
  2. Save
- **Test Data:** "   "
- **Expected Result:** Validation error displayed or trimmed to empty and rejected

#### Verify category name with special characters validation
- **Module:** FAQ Category Management
- **Description:** Verify category name with special characters validation
- **Precondition:** Adding category
- **Steps:**
  1. Enter category name with special characters
  2. Save
- **Test Data:** Category name with special chars
- **Expected Result:** Category saved successfully or validation error if not allowed

#### Verify category name XSS prevention
- **Module:** FAQ Category Management
- **Description:** Verify category name XSS prevention
- **Precondition:** Adding category
- **Steps:**
  1. Enter category name with HTML tags
  2. Save
  3. View category list
- **Test Data:** Category name with HTML tags
- **Expected Result:** HTML tags sanitized, not executed

#### Verify case-insensitive duplicate category name check
- **Module:** FAQ Category Management
- **Description:** Verify case-insensitive duplicate category name check
- **Precondition:** Category "Robotics" exists
- **Steps:**
  1. Add category with name "ROBOTICS" or "robotics"
  2. Save
- **Test Data:** Case variation of existing category name
- **Expected Result:** Duplicate name error message shown

#### Verify edit category to duplicate name fails
- **Module:** FAQ Category Management
- **Description:** Verify edit category to duplicate name fails
- **Precondition:** Two categories exist
- **Steps:**
  1. Edit first category to match second category name
  2. Save
- **Test Data:** Duplicate category name
- **Expected Result:** Duplicate name error message shown

#### Verify edit category with empty name fails
- **Module:** FAQ Category Management
- **Description:** Verify edit category with empty name fails
- **Precondition:** Category exists
- **Steps:**
  1. Edit category name to empty
  2. Save
- **Test Data:** Empty name
- **Expected Result:** Mandatory field error displayed

#### Verify delete confirmation modal cancel functionality
- **Module:** FAQ Category Management
- **Description:** Verify delete confirmation modal cancel functionality
- **Precondition:** Category exists
- **Steps:**
  1. Click Delete
  2. Click Cancel in confirmation modal
- **Test Data:** N/A
- **Expected Result:** Category not deleted, modal closed

#### Verify search with special characters
- **Module:** FAQ Category Management
- **Description:** Verify search with special characters
- **Precondition:** Categories exist
- **Steps:**
  1. Enter search term with special characters
- **Test Data:** Search term with special chars
- **Expected Result:** Search handles special characters correctly

---

### 3. FAQ Management

#### Verify FAQ list page loads with all created FAQs
- **Module:** FAQ Management
- **Description:** Verify FAQ list page loads with all created FAQs
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Login as Super Admin
  2. Navigate to FAQ Management
- **Test Data:** N/A
- **Expected Result:** All FAQs displayed with basic details

#### Verify Add New FAQs button visibility
- **Module:** FAQ Management
- **Description:** Verify Add New FAQs button visibility
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Open FAQ list
- **Test Data:** N/A
- **Expected Result:** Add New FAQs button visible

#### Verify new FAQ creation with valid inputs
- **Module:** FAQ Management
- **Description:** Verify new FAQ creation with valid inputs
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Click Create FAQ
  2. Fill all fields
  3. Save
- **Test Data:** Valid FAQ data
- **Expected Result:** FAQ created successfully

#### Verify category selection is mandatory
- **Module:** FAQ Management
- **Description:** Verify category selection is mandatory
- **Precondition:** Creating FAQ
- **Steps:**
  1. Leave category empty
  2. Save
- **Test Data:** Empty
- **Expected Result:** Validation message shown

#### Verify FAQ name field is mandatory
- **Module:** FAQ Management
- **Description:** Verify FAQ name field is mandatory
- **Precondition:** Creating FAQ
- **Steps:**
  1. Leave name empty
  2. Save
- **Test Data:** Empty
- **Expected Result:** Mandatory field error shown

#### Verify FAQ description max length validation
- **Module:** FAQ Management
- **Description:** Verify FAQ description max length validation
- **Precondition:** Creating FAQ
- **Steps:**
  1. Enter >1500 chars
- **Test Data:** Large text
- **Expected Result:** Validation error displayed

#### Verify cover image upload accepts supported formats
- **Module:** FAQ Management
- **Description:** Verify cover image upload accepts supported formats
- **Precondition:** Creating FAQ
- **Steps:**
  1. Upload image
- **Test Data:** JPG/PNG
- **Expected Result:** Image uploaded successfully

#### Verify unsupported image format rejected
- **Module:** FAQ Management
- **Description:** Verify unsupported image format rejected
- **Precondition:** Creating FAQ
- **Steps:**
  1. Upload file
- **Test Data:** .exe
- **Expected Result:** Error message shown

#### Verify FAQ can be assigned to multiple user types
- **Module:** FAQ Management
- **Description:** Verify FAQ can be assigned to multiple user types
- **Precondition:** Creating FAQ
- **Steps:**
  1. Select School Admin + Teacher
- **Test Data:** Valid
- **Expected Result:** FAQ visible to selected users

#### Verify FAQ visible only to selected users on the guest website and panels
- **Module:** FAQ Management
- **Description:** Verify FAQ visible only to selected users on the guest website and panels
- **Precondition:** FAQ created
- **Steps:**
  1. Navigate to the FAQS section in the guest website
- **Test Data:** N/A
- **Expected Result:** FAQ hidden from unselected roles

#### Verify View FAQ page shows full details
- **Module:** FAQ Management
- **Description:** Verify View FAQ page shows full details
- **Precondition:** FAQ exists
- **Steps:**
  1. Click View
- **Test Data:** N/A
- **Expected Result:** All FAQ fields displayed correctly

#### Verify Edit FAQ functionality
- **Module:** FAQ Management
- **Description:** Verify Edit FAQ functionality
- **Precondition:** FAQ exists
- **Steps:**
  1. Click Edit
  2. Modify fields
  3. Save
- **Test Data:** Updated FAQ data
- **Expected Result:** FAQ updated successfully

#### Verify Delete FAQ functionality
- **Module:** FAQ Management
- **Description:** Verify Delete FAQ functionality
- **Precondition:** FAQ exists
- **Steps:**
  1. Click Delete
  2. Confirm deletion
- **Test Data:** N/A
- **Expected Result:** FAQ deleted successfully

#### Verify at least one user type must be selected
- **Module:** FAQ Management
- **Description:** Verify at least one user type must be selected
- **Precondition:** Creating FAQ
- **Steps:**
  1. Leave all user types unchecked
  2. Save
- **Test Data:** No user types selected
- **Expected Result:** Validation error displayed

#### Verify FAQ description is mandatory
- **Module:** FAQ Management
- **Description:** Verify FAQ description is mandatory
- **Precondition:** Creating FAQ
- **Steps:**
  1. Leave description empty
  2. Save
- **Test Data:** Empty description
- **Expected Result:** Mandatory field error shown

#### Verify FAQ description min length validation
- **Module:** FAQ Management
- **Description:** Verify FAQ description min length validation
- **Precondition:** Creating FAQ
- **Steps:**
  1. Enter description below minimum length
  2. Save
- **Test Data:** Description < min required characters
- **Expected Result:** Min length validation error displayed

#### Verify video upload functionality
- **Module:** FAQ Management
- **Description:** Verify video upload functionality
- **Precondition:** Creating FAQ
- **Steps:**
  1. Upload video file
  2. Save FAQ
- **Test Data:** Valid video file (MP4)
- **Expected Result:** Video uploaded successfully

#### Verify video format validation
- **Module:** FAQ Management
- **Description:** Verify video format validation
- **Precondition:** Creating FAQ
- **Steps:**
  1. Upload unsupported video format
  2. Save
- **Test Data:** Unsupported video format (e.g., .avi, .mov)
- **Expected Result:** Format validation error displayed

#### Verify video file size limit validation
- **Module:** FAQ Management
- **Description:** Verify video file size limit validation
- **Precondition:** Creating FAQ
- **Steps:**
  1. Upload video exceeding size limit
  2. Save
- **Test Data:** Large video file (> size limit)
- **Expected Result:** File size validation error displayed

#### Verify FAQ can be created without cover image
- **Module:** FAQ Management
- **Description:** Verify FAQ can be created without cover image
- **Precondition:** Creating FAQ (cover image optional)
- **Steps:**
  1. Fill all required fields except cover image
  2. Save
- **Test Data:** FAQ data without cover image
- **Expected Result:** FAQ created successfully

#### Verify FAQ can be created without video
- **Module:** FAQ Management
- **Description:** Verify FAQ can be created without video
- **Precondition:** Creating FAQ (video optional)
- **Steps:**
  1. Fill all required fields except video
  2. Save
- **Test Data:** FAQ data without video
- **Expected Result:** FAQ created successfully

#### Verify edit FAQ to remove cover image
- **Module:** FAQ Management
- **Description:** Verify edit FAQ to remove cover image
- **Precondition:** FAQ exists with cover image
- **Steps:**
  1. Edit FAQ
  2. Remove cover image
  3. Save
- **Test Data:** N/A
- **Expected Result:** Cover image removed successfully

#### Verify edit FAQ to remove video
- **Module:** FAQ Management
- **Description:** Verify edit FAQ to remove video
- **Precondition:** FAQ exists with video
- **Steps:**
  1. Edit FAQ
  2. Remove video
  3. Save
- **Test Data:** N/A
- **Expected Result:** Video removed successfully

#### Verify edit FAQ to change user types visibility
- **Module:** FAQ Management
- **Description:** Verify edit FAQ to change user types visibility
- **Precondition:** FAQ exists with user types assigned
- **Steps:**
  1. Edit FAQ
  2. Change user types selection
  3. Save
- **Test Data:** Different user types selection
- **Expected Result:** User types updated, visibility reflects immediately

#### Verify image file size limit validation
- **Module:** FAQ Management
- **Description:** Verify image file size limit validation
- **Precondition:** Creating FAQ
- **Steps:**
  1. Upload image exceeding size limit
  2. Save
- **Test Data:** Large image file (> size limit)
- **Expected Result:** File size validation error displayed

#### Verify FAQ with missing cover image displays fallback
- **Module:** FAQ Management
- **Description:** Verify FAQ with missing cover image displays fallback
- **Precondition:** FAQ exists without cover image
- **Steps:**
  1. View FAQ
- **Test Data:** N/A
- **Expected Result:** Default placeholder image displayed

#### Verify FAQ with missing video displays correctly
- **Module:** FAQ Management
- **Description:** Verify FAQ with missing video displays correctly
- **Precondition:** FAQ exists without video
- **Steps:**
  1. View FAQ
- **Test Data:** N/A
- **Expected Result:** No video section displayed or placeholder shown

#### Verify search FAQ by name functionality
- **Module:** FAQ Management
- **Description:** Verify search FAQ by name functionality
- **Precondition:** Multiple FAQs exist
- **Steps:**
  1. Enter FAQ name in search
  2. Observe results
- **Test Data:** FAQ name
- **Expected Result:** Matching FAQs displayed

#### Verify filter FAQ by category functionality
- **Module:** FAQ Management
- **Description:** Verify filter FAQ by category functionality
- **Precondition:** FAQs exist in multiple categories
- **Steps:**
  1. Select category filter
  2. Observe results
- **Test Data:** Category name
- **Expected Result:** Only FAQs from selected category displayed

#### Verify filter FAQ by user type functionality
- **Module:** FAQ Management
- **Description:** Verify filter FAQ by user type functionality
- **Precondition:** FAQs exist for different user types
- **Steps:**
  1. Select user type filter
  2. Observe results
- **Test Data:** User type (School Admin/Teacher/Student)
- **Expected Result:** Only FAQs for selected user type displayed

---

### 4. School Registration Management

#### Verify registration requests list is displayed
- **Module:** School Registration Management
- **Description:** Verify registration requests list is displayed
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Navigate to School Registration Management
- **Test Data:** N/A
- **Expected Result:** List of all registration requests displayed

#### Verify View Request displays school and admin details
- **Module:** School Registration Management
- **Description:** Verify View Request displays school and admin details
- **Precondition:** Registration request exists
- **Steps:**
  1. Click View on a request
- **Test Data:** N/A
- **Expected Result:** School details and School Admin details displayed

#### Verify Accept Request functionality
- **Module:** School Registration Management
- **Description:** Verify Accept Request functionality
- **Precondition:** Pending registration request exists
- **Steps:**
  1. Click Accept
  2. Edit school details and admin details
  3. Confirm acceptance
- **Test Data:** School name, address, phone, admin name
- **Expected Result:** School created, admin account created, email sent

#### Verify Reject Request functionality
- **Module:** School Registration Management
- **Description:** Verify Reject Request functionality
- **Precondition:** Pending registration request exists
- **Steps:**
  1. Click Reject
  2. Enter rejection reason
  3. Confirm rejection
- **Test Data:** Rejection reason text
- **Expected Result:** Request marked as rejected, email sent

#### Verify no further actions allowed after accept
- **Module:** School Registration Management
- **Description:** Verify no further actions allowed after accept
- **Precondition:** Request already accepted
- **Steps:**
  1. View accepted request
- **Test Data:** N/A
- **Expected Result:** Accept/Reject buttons not available

#### Verify no further actions allowed after reject
- **Module:** School Registration Management
- **Description:** Verify no further actions allowed after reject
- **Precondition:** Request already rejected
- **Steps:**
  1. View rejected request
- **Test Data:** N/A
- **Expected Result:** Accept/Reject buttons not available

#### Verify search functionality
- **Module:** School Registration Management
- **Description:** Verify search functionality
- **Precondition:** Multiple registration requests exist
- **Steps:**
  1. Enter search term
  2. Observe results
- **Test Data:** School name or admin name
- **Expected Result:** Matching requests displayed

#### Verify status column displays correctly
- **Module:** School Registration Management
- **Description:** Verify status column displays correctly
- **Precondition:** Registration requests exist
- **Steps:**
  1. View registration list
- **Test Data:** N/A
- **Expected Result:** Status column shows Pending or Rejected

#### Verify rejection reason is mandatory
- **Module:** School Registration Management
- **Description:** Verify rejection reason is mandatory
- **Precondition:** Rejecting request
- **Steps:**
  1. Click Reject
  2. Leave rejection reason empty
  3. Confirm rejection
- **Test Data:** Empty rejection reason
- **Expected Result:** Mandatory field error displayed

#### Verify rejection reason max length validation
- **Module:** School Registration Management
- **Description:** Verify rejection reason max length validation
- **Precondition:** Rejecting request
- **Steps:**
  1. Enter rejection reason exceeding max length
  2. Confirm rejection
- **Test Data:** Rejection reason > max allowed characters
- **Expected Result:** Length validation error displayed

#### Verify school name is mandatory in accept form
- **Module:** School Registration Management
- **Description:** Verify school name is mandatory in accept form
- **Precondition:** Accepting request
- **Steps:**
  1. Click Accept
  2. Clear school name
  3. Confirm acceptance
- **Test Data:** Empty school name
- **Expected Result:** Mandatory field error displayed

#### Verify school address is mandatory in accept form
- **Module:** School Registration Management
- **Description:** Verify school address is mandatory in accept form
- **Precondition:** Accepting request
- **Steps:**
  1. Click Accept
  2. Clear school address
  3. Confirm acceptance
- **Test Data:** Empty school address
- **Expected Result:** Mandatory field error displayed

#### Verify school phone number format validation
- **Module:** School Registration Management
- **Description:** Verify school phone number format validation
- **Precondition:** Accepting request
- **Steps:**
  1. Enter invalid phone number format
  2. Confirm acceptance
- **Test Data:** Invalid phone format (e.g., "abc123")
- **Expected Result:** Phone format validation error displayed

#### Verify admin name is mandatory in accept form
- **Module:** School Registration Management
- **Description:** Verify admin name is mandatory in accept form
- **Precondition:** Accepting request
- **Steps:**
  1. Click Accept
  2. Clear admin name
  3. Confirm acceptance
- **Test Data:** Empty admin name
- **Expected Result:** Mandatory field error displayed

#### Verify empty registration requests list message
- **Module:** School Registration Management
- **Description:** Verify empty registration requests list message
- **Precondition:** No registration requests exist
- **Steps:**
  1. Navigate to School Registration Management
- **Test Data:** N/A
- **Expected Result:** Empty state message displayed

#### Verify search by school name functionality
- **Module:** School Registration Management
- **Description:** Verify search by school name functionality
- **Precondition:** Multiple registration requests exist
- **Steps:**
  1. Enter school name in search
  2. Observe results
- **Test Data:** School name
- **Expected Result:** Matching requests displayed

#### Verify search by admin name functionality
- **Module:** School Registration Management
- **Description:** Verify search by admin name functionality
- **Precondition:** Multiple registration requests exist
- **Steps:**
  1. Enter admin name in search
  2. Observe results
- **Test Data:** Admin name
- **Expected Result:** Matching requests displayed

#### Verify search by date range functionality
- **Module:** School Registration Management
- **Description:** Verify search by date range functionality
- **Precondition:** Registration requests exist with different dates
- **Steps:**
  1. Select date range in search
  2. Observe results
- **Test Data:** Date range
- **Expected Result:** Requests within date range displayed

#### Verify search by status functionality
- **Module:** School Registration Management
- **Description:** Verify search by status functionality
- **Precondition:** Requests exist with different statuses
- **Steps:**
  1. Filter by status (Pending/Rejected)
  2. Observe results
- **Test Data:** Status filter
- **Expected Result:** Only requests with selected status displayed

#### Verify search with no results message
- **Module:** School Registration Management
- **Description:** Verify search with no results message
- **Precondition:** Registration requests exist
- **Steps:**
  1. Search for non-existent school name
- **Test Data:** Non-existent school name
- **Expected Result:** No results message displayed

---

### 5. School Management

#### Verify school list is displayed
- **Module:** School Management
- **Description:** Verify school list is displayed
- **Precondition:** Super Admin logged in
- **Steps:**
  1. Navigate to School Management
- **Test Data:** N/A
- **Expected Result:** List of all schools displayed with details and status

#### Verify View School displays all details
- **Module:** School Management
- **Description:** Verify View School displays all details
- **Precondition:** School exists
- **Steps:**
  1. Click View on a school
- **Test Data:** N/A
- **Expected Result:** School details, admin details, courses, statistics displayed

#### Verify Edit School functionality
- **Module:** School Management
- **Description:** Verify Edit School functionality
- **Precondition:** School exists
- **Steps:**
  1. Click Edit
  2. Modify school and admin details
  3. Save
- **Test Data:** Updated school name, address, phone, admin name
- **Expected Result:** School updated successfully

#### Verify email and subdomain are read-only
- **Module:** School Management
- **Description:** Verify email and subdomain are read-only
- **Precondition:** Editing school
- **Steps:**
  1. Open edit form
  2. Attempt to edit email and subdomain
- **Test Data:** N/A
- **Expected Result:** Email and subdomain fields are disabled/read-only

#### Verify Inactivate School functionality
- **Module:** School Management
- **Description:** Verify Inactivate School functionality
- **Precondition:** Active school exists
- **Steps:**
  1. Click Inactivate
  2. Confirm inactivation
- **Test Data:** N/A
- **Expected Result:** School inactivated, users logged out, data intact

#### Verify Activate School functionality
- **Module:** School Management
- **Description:** Verify Activate School functionality
- **Precondition:** Inactive school exists
- **Steps:**
  1. Click Activate
  2. Confirm activation
- **Test Data:** N/A
- **Expected Result:** School activated, admin activated

#### Verify search functionality
- **Module:** School Management
- **Description:** Verify search functionality
- **Precondition:** Multiple schools exist
- **Steps:**
  1. Enter search term
  2. Observe results
- **Test Data:** School name
- **Expected Result:** Matching schools displayed

#### Verify statistics display correctly
- **Module:** School Management
- **Description:** Verify statistics display correctly
- **Precondition:** School exists with data
- **Steps:**
  1. View school details
- **Test Data:** N/A
- **Expected Result:** Total teachers, classrooms, and students displayed correctly

#### Verify school name is mandatory in edit form
- **Module:** School Management
- **Description:** Verify school name is mandatory in edit form
- **Precondition:** Editing school
- **Steps:**
  1. Clear school name
  2. Save
- **Test Data:** Empty school name
- **Expected Result:** Mandatory field error displayed

#### Verify school address is mandatory in edit form
- **Module:** School Management
- **Description:** Verify school address is mandatory in edit form
- **Precondition:** Editing school
- **Steps:**
  1. Clear school address
  2. Save
- **Test Data:** Empty school address
- **Expected Result:** Mandatory field error displayed

#### Verify school phone format validation
- **Module:** School Management
- **Description:** Verify school phone format validation
- **Precondition:** Editing school
- **Steps:**
  1. Enter invalid phone number format
  2. Save
- **Test Data:** Invalid phone format
- **Expected Result:** Phone format validation error displayed

#### Verify admin name is mandatory in edit form
- **Module:** School Management
- **Description:** Verify admin name is mandatory in edit form
- **Precondition:** Editing school
- **Steps:**
  1. Clear admin name
  2. Save
- **Test Data:** Empty admin name
- **Expected Result:** Mandatory field error displayed

#### Verify teachers are logged out immediately on school inactivation
- **Module:** School Management
- **Description:** Verify teachers are logged out immediately on school inactivation
- **Precondition:** Active school with logged-in teachers
- **Steps:**
  1. Inactivate school
  2. Verify teacher sessions
- **Test Data:** N/A
- **Expected Result:** All teachers logged out immediately

#### Verify students are logged out immediately on school inactivation
- **Module:** School Management
- **Description:** Verify students are logged out immediately on school inactivation
- **Precondition:** Active school with logged-in students
- **Steps:**
  1. Inactivate school
  2. Verify student sessions
- **Test Data:** N/A
- **Expected Result:** All students logged out immediately

#### Verify School Admin is logged out immediately on school inactivation
- **Module:** School Management
- **Description:** Verify School Admin is logged out immediately on school inactivation
- **Precondition:** Active school with logged-in School Admin
- **Steps:**
  1. Inactivate school
  2. Verify School Admin session
- **Test Data:** N/A
- **Expected Result:** School Admin logged out immediately

#### Verify data remains intact after school inactivation
- **Module:** School Management
- **Description:** Verify data remains intact after school inactivation
- **Precondition:** Active school with data
- **Steps:**
  1. Inactivate school
  2. Verify school data
- **Test Data:** N/A
- **Expected Result:** All school data remains intact

#### Verify chapter access configuration remains unchanged after inactivation
- **Module:** School Management
- **Description:** Verify chapter access configuration remains unchanged after inactivation
- **Precondition:** Active school with chapter access configured
- **Steps:**
  1. Inactivate school
  2. Verify chapter access configuration
- **Test Data:** N/A
- **Expected Result:** Chapter access configuration unchanged

#### Verify School Admin can activate teachers after school activation
- **Module:** School Management
- **Description:** Verify School Admin can activate teachers after school activation
- **Precondition:** School activated, teachers inactive
- **Steps:**
  1. Login as School Admin
  2. Attempt to activate teachers
- **Test Data:** N/A
- **Expected Result:** School Admin can activate teachers

#### Verify School Admin can activate students after school activation
- **Module:** School Management
- **Description:** Verify School Admin can activate students after school activation
- **Precondition:** School activated, students inactive
- **Steps:**
  1. Login as School Admin
  2. Attempt to activate students
- **Test Data:** N/A
- **Expected Result:** School Admin can activate students

#### Verify empty school list message
- **Module:** School Management
- **Description:** Verify empty school list message
- **Precondition:** No schools exist
- **Steps:**
  1. Navigate to School Management
- **Test Data:** N/A
- **Expected Result:** Empty state message displayed

#### Verify school with zero teachers/students/classrooms display
- **Module:** School Management
- **Description:** Verify school with zero teachers/students/classrooms display
- **Precondition:** School exists with no data
- **Steps:**
  1. View school details
- **Test Data:** N/A
- **Expected Result:** Zero counts displayed correctly

#### Verify statistics are accurate for teachers count
- **Module:** School Management
- **Description:** Verify statistics are accurate for teachers count
- **Precondition:** School exists with known teacher count
- **Steps:**
  1. View school statistics
  2. Compare with actual teacher count
- **Test Data:** Known teacher count
- **Expected Result:** Statistics match actual count

#### Verify statistics are accurate for classrooms count
- **Module:** School Management
- **Description:** Verify statistics are accurate for classrooms count
- **Precondition:** School exists with known classroom count
- **Steps:**
  1. View school statistics
  2. Compare with actual classroom count
- **Test Data:** Known classroom count
- **Expected Result:** Statistics match actual count

#### Verify statistics are accurate for students count
- **Module:** School Management
- **Description:** Verify statistics are accurate for students count
- **Precondition:** School exists with known student count
- **Steps:**
  1. View school statistics
  2. Compare with actual student count
- **Test Data:** Known student count
- **Expected Result:** Statistics match actual count

#### Verify search by school name functionality
- **Module:** School Management
- **Description:** Verify search by school name functionality
- **Precondition:** Multiple schools exist
- **Steps:**
  1. Enter school name in search
  2. Observe results
- **Test Data:** School name
- **Expected Result:** Matching schools displayed

#### Verify search by status functionality
- **Module:** School Management
- **Description:** Verify search by status functionality
- **Precondition:** Schools exist with different statuses
- **Steps:**
  1. Filter by status (Active/Inactive)
  2. Observe results
- **Test Data:** Status filter
- **Expected Result:** Only schools with selected status displayed

#### Verify search by admin name functionality
- **Module:** School Management
- **Description:** Verify search by admin name functionality
- **Precondition:** Multiple schools exist
- **Steps:**
  1. Enter admin name in search
  2. Observe results
- **Test Data:** Admin name
- **Expected Result:** Matching schools displayed

#### Verify search with no results message
- **Module:** School Management
- **Description:** Verify search with no results message
- **Precondition:** Schools exist
- **Steps:**
  1. Search for non-existent school name
- **Test Data:** Non-existent school name
- **Expected Result:** No results message displayed

---

## School Admin Role - Test Cases

### 6. Login

#### Verify School Admin receives onboarding email
- **Module:** Login
- **Description:** Verify School Admin receives onboarding email
- **Precondition:** School Admin account created by Super Admin
- **Steps:**
  1. Check email inbox
- **Test Data:** N/A
- **Expected Result:** Onboarding email received with password setup instructions

#### Verify password setup is mandatory before first login
- **Module:** Login
- **Description:** Verify password setup is mandatory before first login
- **Precondition:** School Admin account created, no password set
- **Steps:**
  1. Attempt to login without setting password
- **Test Data:** N/A
- **Expected Result:** Password setup required before login

#### Verify login works only via email and password
- **Module:** Login
- **Description:** Verify login works only via email and password
- **Precondition:** School Admin password set
- **Steps:**
  1. Enter email and password
  2. Click Login
- **Test Data:** Valid email and password
- **Expected Result:** Login successful

#### Verify Clever/Google login not shown on first login
- **Module:** Login
- **Description:** Verify Clever/Google login not shown on first login
- **Precondition:** First time login
- **Steps:**
  1. Open login page
  2. Observe login options
- **Test Data:** N/A
- **Expected Result:** Clever/Google login options not visible

#### Verify password setup page displays correctly
- **Module:** Login
- **Description:** Verify password setup page displays correctly
- **Precondition:** School Admin account created, password not set
- **Steps:**
  1. Access password setup link from email
- **Test Data:** N/A
- **Expected Result:** Password setup form displayed correctly

#### Verify password setup form validation
- **Module:** Login
- **Description:** Verify password setup form validation
- **Precondition:** On password setup page
- **Steps:**
  1. Leave password fields empty
  2. Submit
- **Test Data:** Empty password fields
- **Expected Result:** Validation errors displayed

#### Verify password policy validation during setup
- **Module:** Login
- **Description:** Verify password policy validation during setup
- **Precondition:** On password setup page
- **Steps:**
  1. Enter password that doesn't meet policy
  2. Submit
- **Test Data:** Weak password
- **Expected Result:** Password policy validation error displayed

#### Verify password confirmation match validation during setup
- **Module:** Login
- **Description:** Verify password confirmation match validation during setup
- **Precondition:** On password setup page
- **Steps:**
  1. Enter password and mismatched confirmation
  2. Submit
- **Test Data:** Password and mismatched confirmation
- **Expected Result:** Password mismatch error displayed

#### Verify invalid email format validation
- **Module:** Login
- **Description:** Verify invalid email format validation
- **Precondition:** On login page
- **Steps:**
  1. Enter invalid email format
  2. Click Login
- **Test Data:** Invalid email (e.g., "invalid-email")
- **Expected Result:** Email format validation error displayed

#### Verify invalid password validation
- **Module:** Login
- **Description:** Verify invalid password validation
- **Precondition:** Valid email entered
- **Steps:**
  1. Enter invalid password
  2. Click Login
- **Test Data:** Invalid password
- **Expected Result:** Login error message displayed

#### Verify wrong password error message
- **Module:** Login
- **Description:** Verify wrong password error message
- **Precondition:** Valid email exists
- **Steps:**
  1. Enter correct email with wrong password
  2. Click Login
- **Test Data:** Correct email, wrong password
- **Expected Result:** Appropriate error message displayed

#### Verify non-existent email error message
- **Module:** Login
- **Description:** Verify non-existent email error message
- **Precondition:** On login page
- **Steps:**
  1. Enter non-existent email
  2. Click Login
- **Test Data:** Non-existent email
- **Expected Result:** Appropriate error message displayed

#### Verify onboarding email content verification
- **Module:** Login
- **Description:** Verify onboarding email content verification
- **Precondition:** School Admin account created
- **Steps:**
  1. Check email inbox
  2. Verify email content
- **Test Data:** N/A
- **Expected Result:** Email contains password setup instructions and link

#### Verify password setup link functionality
- **Module:** Login
- **Description:** Verify password setup link functionality
- **Precondition:** Onboarding email received
- **Steps:**
  1. Click password setup link from email
- **Test Data:** Password setup link
- **Expected Result:** Redirected to password setup page

#### Verify expired password setup link handling
- **Module:** Login
- **Description:** Verify expired password setup link handling
- **Precondition:** Password setup link expired
- **Steps:**
  1. Click expired password setup link
- **Test Data:** Expired link
- **Expected Result:** Expiration message displayed

---

### 7. Forgot / Reset Password

#### Verify Forgot Password link is available
- **Module:** Forgot / Reset Password
- **Description:** Verify Forgot Password link is available
- **Precondition:** On login page
- **Steps:**
  1. Observe login page
- **Test Data:** N/A
- **Expected Result:** Forgot Password link visible

#### Verify reset link sent to registered email
- **Module:** Forgot / Reset Password
- **Description:** Verify reset link sent to registered email
- **Precondition:** School Admin account exists
- **Steps:**
  1. Click Forgot Password
  2. Enter registered email
  3. Submit
- **Test Data:** Registered email
- **Expected Result:** Reset link sent to email

#### Verify reset link expires after configured time
- **Module:** Forgot / Reset Password
- **Description:** Verify reset link expires after configured time
- **Precondition:** Reset link received
- **Steps:**
  1. Wait for expiration time
  2. Click expired link
- **Test Data:** Expired reset link
- **Expected Result:** Expiration message displayed

#### Verify user can login after reset
- **Module:** Forgot / Reset Password
- **Description:** Verify user can login after reset
- **Precondition:** Password reset completed
- **Steps:**
  1. Login with new password
- **Test Data:** New password
- **Expected Result:** Login successful

#### Verify invalid email format validation in forgot password
- **Module:** Forgot / Reset Password
- **Description:** Verify invalid email format validation in forgot password
- **Precondition:** On forgot password page
- **Steps:**
  1. Enter invalid email format
  2. Submit
- **Test Data:** Invalid email format
- **Expected Result:** Email format validation error displayed

#### Verify non-existent email error message in forgot password
- **Module:** Forgot / Reset Password
- **Description:** Verify non-existent email error message in forgot password
- **Precondition:** On forgot password page
- **Steps:**
  1. Enter non-existent email
  2. Submit
- **Test Data:** Non-existent email
- **Expected Result:** Appropriate error message displayed

#### Verify email sent confirmation message
- **Module:** Forgot / Reset Password
- **Description:** Verify email sent confirmation message
- **Precondition:** Valid email entered
- **Steps:**
  1. Submit forgot password form
- **Test Data:** Valid registered email
- **Expected Result:** Email sent confirmation message displayed

#### Verify password policy validation in reset password
- **Module:** Forgot / Reset Password
- **Description:** Verify password policy validation in reset password
- **Precondition:** On reset password page
- **Steps:**
  1. Enter password that doesn't meet policy
  2. Submit
- **Test Data:** Weak password
- **Expected Result:** Password policy validation error displayed

#### Verify password confirmation match validation in reset password
- **Module:** Forgot / Reset Password
- **Description:** Verify password confirmation match validation in reset password
- **Precondition:** On reset password page
- **Steps:**
  1. Enter password and mismatched confirmation
  2. Submit
- **Test Data:** Password and mismatched confirmation
- **Expected Result:** Password mismatch error displayed

#### Verify reset link format validation
- **Module:** Forgot / Reset Password
- **Description:** Verify reset link format validation
- **Precondition:** Reset link received
- **Steps:**
  1. Access reset link
- **Test Data:** Reset link
- **Expected Result:** Reset password page displayed correctly

#### Verify reset link used twice fails
- **Module:** Forgot / Reset Password
- **Description:** Verify reset link used twice fails
- **Precondition:** Reset link already used once
- **Steps:**
  1. Use reset link again
- **Test Data:** Previously used reset link
- **Expected Result:** Link expired or invalid message displayed

---

### 8. Profile

#### Verify School Admin can view profile details
- **Module:** Profile
- **Description:** Verify School Admin can view profile details
- **Precondition:** School Admin logged in
- **Steps:**
  1. Navigate to Profile page
- **Test Data:** N/A
- **Expected Result:** Profile details and school details displayed

#### Verify School Admin can edit profile and school details
- **Module:** Profile
- **Description:** Verify School Admin can edit profile and school details
- **Precondition:** School Admin logged in
- **Steps:**
  1. Click Edit Profile
  2. Modify profile fields
  3. Save
- **Test Data:** Updated first name, last name, phone
- **Expected Result:** Profile updated successfully

#### Verify email and domain are not editable
- **Module:** Profile
- **Description:** Verify email and domain are not editable
- **Precondition:** Editing profile
- **Steps:**
  1. Open edit form
  2. Attempt to edit email and domain
- **Test Data:** N/A
- **Expected Result:** Email and domain fields are disabled/read-only

#### Verify first name is mandatory
- **Module:** Profile
- **Description:** Verify first name is mandatory
- **Precondition:** Editing profile
- **Steps:**
  1. Clear first name
  2. Save
- **Test Data:** Empty first name
- **Expected Result:** Mandatory field error displayed

#### Verify last name is mandatory
- **Module:** Profile
- **Description:** Verify last name is mandatory
- **Precondition:** Editing profile
- **Steps:**
  1. Clear last name
  2. Save
- **Test Data:** Empty last name
- **Expected Result:** Mandatory field error displayed

#### Verify phone number format validation
- **Module:** Profile
- **Description:** Verify phone number format validation
- **Precondition:** Editing profile
- **Steps:**
  1. Enter invalid phone number format
  2. Save
- **Test Data:** Invalid phone format
- **Expected Result:** Phone format validation error displayed

#### Verify phone number with country code validation
- **Module:** Profile
- **Description:** Verify phone number with country code validation
- **Precondition:** Editing profile
- **Steps:**
  1. Select country code and enter phone number
  2. Save
- **Test Data:** Country code and phone number
- **Expected Result:** Phone number saved successfully

#### Verify special characters in name fields
- **Module:** Profile
- **Description:** Verify special characters in name fields
- **Precondition:** Editing profile
- **Steps:**
  1. Enter name with special characters
  2. Save
- **Test Data:** Name with special chars (e.g., "O'Brien", "José")
- **Expected Result:** Name saved successfully

#### Verify school name edit functionality
- **Module:** Profile
- **Description:** Verify school name edit functionality
- **Precondition:** Editing profile
- **Steps:**
  1. Edit school name
  2. Save
- **Test Data:** Updated school name
- **Expected Result:** School name updated successfully

#### Verify school address edit functionality
- **Module:** Profile
- **Description:** Verify school address edit functionality
- **Precondition:** Editing profile
- **Steps:**
  1. Edit school address
  2. Save
- **Test Data:** Updated school address
- **Expected Result:** School address updated successfully

#### Verify school phone edit functionality
- **Module:** Profile
- **Description:** Verify school phone edit functionality
- **Precondition:** Editing profile
- **Steps:**
  1. Edit school phone
  2. Save
- **Test Data:** Updated school phone
- **Expected Result:** School phone updated successfully

#### Verify school details validation
- **Module:** Profile
- **Description:** Verify school details validation
- **Precondition:** Editing profile
- **Steps:**
  1. Enter invalid school details
  2. Save
- **Test Data:** Invalid school data
- **Expected Result:** Validation errors displayed

#### Verify email field read-only verification
- **Module:** Profile
- **Description:** Verify email field read-only verification
- **Precondition:** Editing profile
- **Steps:**
  1. Attempt to edit email field
- **Test Data:** N/A
- **Expected Result:** Email field is disabled or read-only

#### Verify domain field read-only verification
- **Module:** Profile
- **Description:** Verify domain field read-only verification
- **Precondition:** Editing profile
- **Steps:**
  1. Attempt to edit domain field
- **Test Data:** N/A
- **Expected Result:** Domain field is disabled or read-only

#### Verify attempt to edit read-only fields fails
- **Module:** Profile
- **Description:** Verify attempt to edit read-only fields fails
- **Precondition:** Editing profile
- **Steps:**
  1. Attempt to modify read-only fields via browser dev tools
  2. Save
- **Test Data:** N/A
- **Expected Result:** Changes not saved, validation error displayed

---

### 9. Change Password

#### Verify current password is mandatory
- **Module:** Change Password
- **Description:** Verify current password is mandatory
- **Precondition:** School Admin logged in
- **Steps:**
  1. Navigate to Change Password
  2. Leave current password empty
  3. Enter new password
  4. Save
- **Test Data:** Empty current password
- **Expected Result:** Mandatory field error displayed

#### Verify new password follows password policy
- **Module:** Change Password
- **Description:** Verify new password follows password policy
- **Precondition:** School Admin logged in
- **Steps:**
  1. Navigate to Change Password
  2. Enter weak password
  3. Save
- **Test Data:** Weak password (e.g., "123")
- **Expected Result:** Password policy validation error displayed

#### Verify success message shown after password change
- **Module:** Change Password
- **Description:** Verify success message shown after password change
- **Precondition:** School Admin logged in
- **Steps:**
  1. Navigate to Change Password
  2. Enter current and new password
  3. Save
- **Test Data:** Valid current and new password
- **Expected Result:** Success message displayed

#### Verify current password incorrect error
- **Module:** Change Password
- **Description:** Verify current password incorrect error
- **Precondition:** School Admin logged in
- **Steps:**
  1. Navigate to Change Password
  2. Enter incorrect current password
  3. Enter new password
  4. Save
- **Test Data:** Incorrect current password
- **Expected Result:** Current password incorrect error displayed

#### Verify new password same as current password validation
- **Module:** Change Password
- **Description:** Verify new password same as current password validation
- **Precondition:** School Admin logged in
- **Steps:**
  1. Navigate to Change Password
  2. Enter current password as new password
  3. Save
- **Test Data:** Same password for current and new
- **Expected Result:** Validation error displayed (if not allowed)

#### Verify password confirmation mismatch error
- **Module:** Change Password
- **Description:** Verify password confirmation mismatch error
- **Precondition:** School Admin logged in
- **Steps:**
  1. Navigate to Change Password
  2. Enter current password
  3. Enter new password and mismatched confirmation
  4. Save
- **Test Data:** Mismatched password confirmation
- **Expected Result:** Password mismatch error displayed

#### Verify password policy details display
- **Module:** Change Password
- **Description:** Verify password policy details display
- **Precondition:** On change password page
- **Steps:**
  1. Observe password policy information
- **Test Data:** N/A
- **Expected Result:** Password policy requirements displayed

#### Verify minimum length validation
- **Module:** Change Password
- **Description:** Verify minimum length validation
- **Precondition:** School Admin logged in
- **Steps:**
  1. Enter password below minimum length
  2. Save
- **Test Data:** Password < minimum length
- **Expected Result:** Minimum length validation error displayed

#### Verify maximum length validation
- **Module:** Change Password
- **Description:** Verify maximum length validation
- **Precondition:** School Admin logged in
- **Steps:**
  1. Enter password exceeding maximum length
  2. Save
- **Test Data:** Password > maximum length
- **Expected Result:** Maximum length validation error displayed

#### Verify special character requirement
- **Module:** Change Password
- **Description:** Verify special character requirement
- **Precondition:** School Admin logged in
- **Steps:**
  1. Enter password without special characters
  2. Save
- **Test Data:** Password without special chars
- **Expected Result:** Special character requirement error displayed

#### Verify number requirement
- **Module:** Change Password
- **Description:** Verify number requirement
- **Precondition:** School Admin logged in
- **Steps:**
  1. Enter password without numbers
  2. Save
- **Test Data:** Password without numbers
- **Expected Result:** Number requirement error displayed

#### Verify uppercase/lowercase requirement
- **Module:** Change Password
- **Description:** Verify uppercase/lowercase requirement
- **Precondition:** School Admin logged in
- **Steps:**
  1. Enter password without uppercase/lowercase
  2. Save
- **Test Data:** Password without uppercase/lowercase
- **Expected Result:** Uppercase/lowercase requirement error displayed

---

### 10. Logout

#### Verify logout terminates session
- **Module:** Logout
- **Description:** Verify logout terminates session
- **Precondition:** School Admin logged in
- **Steps:**
  1. Click Logout
- **Test Data:** N/A
- **Expected Result:** Session terminated

#### Verify user redirected to login page after logout
- **Module:** Logout
- **Description:** Verify user redirected to login page after logout
- **Precondition:** School Admin logged in
- **Steps:**
  1. Click Logout
- **Test Data:** N/A
- **Expected Result:** Redirected to login page

---

## Guest User Role - Test Cases

### 11. Landing Website

#### Verify website content is static and predefined
- **Module:** Landing Website
- **Description:** Verify website content is static and predefined
- **Precondition:** Access guest website
- **Steps:**
  1. Navigate to home page
- **Test Data:** N/A
- **Expected Result:** Static content displayed

#### Verify website language is English
- **Module:** Landing Website
- **Description:** Verify website language is English
- **Precondition:** Access guest website
- **Steps:**
  1. Observe website content
- **Test Data:** N/A
- **Expected Result:** All content in English

#### Verify all pages are publicly accessible
- **Module:** Landing Website
- **Description:** Verify all pages are publicly accessible
- **Precondition:** Not logged in
- **Steps:**
  1. Navigate to various pages
- **Test Data:** N/A
- **Expected Result:** All pages accessible without login

#### Verify home page displays overview section
- **Module:** Landing Website
- **Description:** Verify home page displays overview section
- **Precondition:** Access home page
- **Steps:**
  1. Scroll to overview section
- **Test Data:** N/A
- **Expected Result:** Banner images, title, description displayed

#### Verify contact sales section displayed
- **Module:** Landing Website
- **Description:** Verify contact sales section displayed
- **Precondition:** Access home page
- **Steps:**
  1. Scroll to contact sales section
- **Test Data:** N/A
- **Expected Result:** Contact sales section visible

#### Verify benefits section displayed
- **Module:** Landing Website
- **Description:** Verify benefits section displayed
- **Precondition:** Access home page
- **Steps:**
  1. Scroll to benefits section
- **Test Data:** N/A
- **Expected Result:** Benefits for students and schools displayed

#### Verify features section displayed
- **Module:** Landing Website
- **Description:** Verify features section displayed
- **Precondition:** Access home page
- **Steps:**
  1. Scroll to features section
- **Test Data:** N/A
- **Expected Result:** Key features displayed as cards

#### Verify course details section shows only courses with published chapters
- **Module:** Landing Website
- **Description:** Verify course details section shows only courses with published chapters
- **Precondition:** Courses exist with published chapters
- **Steps:**
  1. Scroll to course details section
- **Test Data:** N/A
- **Expected Result:** Only courses with at least one published chapter displayed

#### Verify client reviews section displayed
- **Module:** Landing Website
- **Description:** Verify client reviews section displayed
- **Precondition:** Access home page
- **Steps:**
  1. Scroll to reviews section
- **Test Data:** N/A
- **Expected Result:** Review cards with name, image, and testimonial displayed

#### Verify total user counts displayed
- **Module:** Landing Website
- **Description:** Verify total user counts displayed
- **Precondition:** Access home page
- **Steps:**
  1. Observe user count section
- **Test Data:** N/A
- **Expected Result:** Total user counts displayed

#### Verify alerts count displayed
- **Module:** Landing Website
- **Description:** Verify alerts count displayed
- **Precondition:** Access home page
- **Steps:**
  1. Observe alerts count section
- **Test Data:** N/A
- **Expected Result:** Alerts count displayed

---

### 12. Contact Page

#### Verify contact form fields displayed
- **Module:** Contact Page
- **Description:** Verify contact form fields displayed
- **Precondition:** Navigate to Contact page
- **Steps:**
  1. Open Contact page
- **Test Data:** N/A
- **Expected Result:** Name, email, subject, description fields visible

#### Verify all fields are validated
- **Module:** Contact Page
- **Description:** Verify all fields are validated
- **Precondition:** On Contact page
- **Steps:**
  1. Leave fields empty
  2. Submit form
- **Test Data:** Empty fields
- **Expected Result:** Validation errors displayed

#### Verify email validation
- **Module:** Contact Page
- **Description:** Verify email validation
- **Precondition:** On Contact page
- **Steps:**
  1. Enter invalid email format
  2. Submit form
- **Test Data:** Invalid email (e.g., "invalid-email")
- **Expected Result:** Email validation error displayed

#### Verify email sent to system admin
- **Module:** Contact Page
- **Description:** Verify email sent to system admin
- **Precondition:** On Contact page
- **Steps:**
  1. Fill all fields
  2. Submit form
- **Test Data:** Valid name, email, subject, description
- **Expected Result:** Email sent to system admin, success message displayed

#### Verify name field is mandatory
- **Module:** Contact Page
- **Description:** Verify name field is mandatory
- **Precondition:** On Contact page
- **Steps:**
  1. Leave name field empty
  2. Submit form
- **Test Data:** Empty name
- **Expected Result:** Mandatory field error displayed

#### Verify email field is mandatory
- **Module:** Contact Page
- **Description:** Verify email field is mandatory
- **Precondition:** On Contact page
- **Steps:**
  1. Leave email field empty
  2. Submit form
- **Test Data:** Empty email
- **Expected Result:** Mandatory field error displayed

#### Verify subject field is mandatory
- **Module:** Contact Page
- **Description:** Verify subject field is mandatory
- **Precondition:** On Contact page
- **Steps:**
  1. Leave subject field empty
  2. Submit form
- **Test Data:** Empty subject
- **Expected Result:** Mandatory field error displayed

#### Verify description field is mandatory
- **Module:** Contact Page
- **Description:** Verify description field is mandatory
- **Precondition:** On Contact page
- **Steps:**
  1. Leave description field empty
  2. Submit form
- **Test Data:** Empty description
- **Expected Result:** Mandatory field error displayed

#### Verify name field max length validation
- **Module:** Contact Page
- **Description:** Verify name field max length validation
- **Precondition:** On Contact page
- **Steps:**
  1. Enter name exceeding max length
  2. Submit form
- **Test Data:** Name > max allowed characters
- **Expected Result:** Max length validation error displayed

#### Verify subject field max length validation
- **Module:** Contact Page
- **Description:** Verify subject field max length validation
- **Precondition:** On Contact page
- **Steps:**
  1. Enter subject exceeding max length
  2. Submit form
- **Test Data:** Subject > max allowed characters
- **Expected Result:** Max length validation error displayed

#### Verify description field max length validation
- **Module:** Contact Page
- **Description:** Verify description field max length validation
- **Precondition:** On Contact page
- **Steps:**
  1. Enter description exceeding max length
  2. Submit form
- **Test Data:** Description > max allowed characters
- **Expected Result:** Max length validation error displayed

#### Verify email format validation for invalid formats
- **Module:** Contact Page
- **Description:** Verify email format validation for invalid formats
- **Precondition:** On Contact page
- **Steps:**
  1. Enter various invalid email formats
  2. Submit form
- **Test Data:** Invalid email formats (e.g., "test@", "@test.com", "test.com")
- **Expected Result:** Email format validation error displayed

#### Verify form submission with network failure
- **Module:** Contact Page
- **Description:** Verify form submission with network failure
- **Precondition:** Network failure simulated
- **Steps:**
  1. Fill form
  2. Submit form
- **Test Data:** Valid form data
- **Expected Result:** Error message displayed, form data retained

#### Verify duplicate submission prevention
- **Module:** Contact Page
- **Description:** Verify duplicate submission prevention
- **Precondition:** Form submitted successfully
- **Steps:**
  1. Submit form again immediately
- **Test Data:** Same form data
- **Expected Result:** Duplicate submission prevented or error message displayed

---

### 13. FAQs Page

#### Verify FAQs page contains three tabs
- **Module:** FAQs Page
- **Description:** Verify FAQs page contains three tabs
- **Precondition:** Navigate to FAQs page
- **Steps:**
  1. Open FAQs page
- **Test Data:** N/A
- **Expected Result:** School, Teacher, and Student tabs visible

#### Verify only relevant FAQs shown in School tab
- **Module:** FAQs Page
- **Description:** Verify only relevant FAQs shown in School tab
- **Precondition:** FAQs exist for School Admin
- **Steps:**
  1. Click School tab
- **Test Data:** N/A
- **Expected Result:** Only School Admin FAQs displayed

#### Verify only relevant FAQs shown in Teacher tab
- **Module:** FAQs Page
- **Description:** Verify only relevant FAQs shown in Teacher tab
- **Precondition:** FAQs exist for Teacher
- **Steps:**
  1. Click Teacher tab
- **Test Data:** N/A
- **Expected Result:** Only Teacher FAQs displayed

#### Verify only relevant FAQs shown in Student tab
- **Module:** FAQs Page
- **Description:** Verify only relevant FAQs shown in Student tab
- **Precondition:** FAQs exist for Student
- **Steps:**
  1. Click Student tab
- **Test Data:** N/A
- **Expected Result:** Only Student FAQs displayed

#### Verify FAQs fetched from admin-configured data
- **Module:** FAQs Page
- **Description:** Verify FAQs fetched from admin-configured data
- **Precondition:** FAQs created by Super Admin
- **Steps:**
  1. View FAQs in guest website
  2. Compare with admin-created FAQs
- **Test Data:** N/A
- **Expected Result:** FAQs match admin-configured data

#### Verify no FAQs available message for School tab
- **Module:** FAQs Page
- **Description:** Verify no FAQs available message for School tab
- **Precondition:** No FAQs exist for School Admin
- **Steps:**
  1. Click School tab
- **Test Data:** N/A
- **Expected Result:** No FAQs available message displayed

#### Verify no FAQs available message for Teacher tab
- **Module:** FAQs Page
- **Description:** Verify no FAQs available message for Teacher tab
- **Precondition:** No FAQs exist for Teacher
- **Steps:**
  1. Click Teacher tab
- **Test Data:** N/A
- **Expected Result:** No FAQs available message displayed

#### Verify no FAQs available message for Student tab
- **Module:** FAQs Page
- **Description:** Verify no FAQs available message for Student tab
- **Precondition:** No FAQs exist for Student
- **Steps:**
  1. Click Student tab
- **Test Data:** N/A
- **Expected Result:** No FAQs available message displayed

#### Verify tab switching preserves functionality
- **Module:** FAQs Page
- **Description:** Verify tab switching preserves functionality
- **Precondition:** FAQs exist for all tabs
- **Steps:**
  1. Switch between tabs multiple times
  2. Verify FAQ display
- **Test Data:** N/A
- **Expected Result:** FAQs display correctly for each tab

#### Verify active tab highlighting
- **Module:** FAQs Page
- **Description:** Verify active tab highlighting
- **Precondition:** On FAQs page
- **Steps:**
  1. Click different tabs
  2. Observe tab highlighting
- **Test Data:** N/A
- **Expected Result:** Active tab is highlighted correctly

#### Verify FAQ with missing cover image displays fallback
- **Module:** FAQs Page
- **Description:** Verify FAQ with missing cover image displays fallback
- **Precondition:** FAQ exists without cover image
- **Steps:**
  1. View FAQ in guest website
- **Test Data:** N/A
- **Expected Result:** Default placeholder image displayed

#### Verify FAQ with missing video displays correctly
- **Module:** FAQs Page
- **Description:** Verify FAQ with missing video displays correctly
- **Precondition:** FAQ exists without video
- **Steps:**
  1. View FAQ in guest website
- **Test Data:** N/A
- **Expected Result:** No video section displayed or placeholder shown

#### Verify FAQ description truncation for long content
- **Module:** FAQs Page
- **Description:** Verify FAQ description truncation for long content
- **Precondition:** FAQ exists with very long description
- **Steps:**
  1. View FAQ in guest website
- **Test Data:** N/A
- **Expected Result:** Description truncated with read more option or scrollable

---

### 14. Terms & Privacy Policy

#### Verify Terms & Conditions content fetched from admin
- **Module:** Terms & Privacy Policy
- **Description:** Verify Terms & Conditions content fetched from admin
- **Precondition:** Terms content configured by admin
- **Steps:**
  1. Navigate to Terms & Conditions page
- **Test Data:** N/A
- **Expected Result:** Content matches admin-configured content

#### Verify Terms & Conditions is read-only
- **Module:** Terms & Privacy Policy
- **Description:** Verify Terms & Conditions is read-only
- **Precondition:** On Terms & Conditions page
- **Steps:**
  1. Attempt to edit content
- **Test Data:** N/A
- **Expected Result:** Content is read-only, no edit option

#### Verify Terms & Conditions is publicly accessible
- **Module:** Terms & Privacy Policy
- **Description:** Verify Terms & Conditions is publicly accessible
- **Precondition:** Not logged in
- **Steps:**
  1. Navigate to Terms & Conditions page
- **Test Data:** N/A
- **Expected Result:** Page accessible without login

#### Verify Privacy Policy content fetched from admin
- **Module:** Terms & Privacy Policy
- **Description:** Verify Privacy Policy content fetched from admin
- **Precondition:** Privacy Policy content configured by admin
- **Steps:**
  1. Navigate to Privacy Policy page
- **Test Data:** N/A
- **Expected Result:** Content matches admin-configured content

#### Verify Privacy Policy is read-only
- **Module:** Terms & Privacy Policy
- **Description:** Verify Privacy Policy is read-only
- **Precondition:** On Privacy Policy page
- **Steps:**
  1. Attempt to edit content
- **Test Data:** N/A
- **Expected Result:** Content is read-only, no edit option

#### Verify Privacy Policy is publicly accessible
- **Module:** Terms & Privacy Policy
- **Description:** Verify Privacy Policy is publicly accessible
- **Precondition:** Not logged in
- **Steps:**
  1. Navigate to Privacy Policy page
- **Test Data:** N/A
- **Expected Result:** Page accessible without login

#### Verify empty Terms & Conditions content handling
- **Module:** Terms & Privacy Policy
- **Description:** Verify empty Terms & Conditions content handling
- **Precondition:** Terms content not configured
- **Steps:**
  1. Navigate to Terms & Conditions page
- **Test Data:** N/A
- **Expected Result:** Empty content message or default content displayed

#### Verify empty Privacy Policy content handling
- **Module:** Terms & Privacy Policy
- **Description:** Verify empty Privacy Policy content handling
- **Precondition:** Privacy Policy content not configured
- **Steps:**
  1. Navigate to Privacy Policy page
- **Test Data:** N/A
- **Expected Result:** Empty content message or default content displayed

#### Verify very long content scrolling
- **Module:** Terms & Privacy Policy
- **Description:** Verify very long content scrolling
- **Precondition:** Terms/Privacy Policy with very long content
- **Steps:**
  1. Navigate to page
  2. Scroll through content
- **Test Data:** N/A
- **Expected Result:** Content scrolls correctly, all content accessible

#### Verify content formatting preservation
- **Module:** Terms & Privacy Policy
- **Description:** Verify content formatting preservation
- **Precondition:** Terms/Privacy Policy with formatted content
- **Steps:**
  1. View content
- **Test Data:** N/A
- **Expected Result:** Formatting (bold, lists, paragraphs) preserved correctly

---

## Test Case Summary

### Total Test Cases by Module

| Module | Test Cases Count |
|--------|------------------|
| Manage Course | 45 |
| FAQ Category Management | 38 |
| FAQ Management | 33 |
| School Registration Management | 20 |
| School Management | 28 |
| School Admin - Login | 16 |
| School Admin - Forgot/Reset Password | 12 |
| School Admin - Profile | 16 |
| School Admin - Change Password | 13 |
| School Admin - Logout | 2 |
| Guest User - Landing Website | 11 |
| Guest User - Contact Page | 15 |
| Guest User - FAQs Page | 14 |
| Guest User - Terms & Privacy Policy | 11 |

**Total Test Cases: 278**

---

## Test Execution Tags

- `@course` - Course Management tests
- `@faq-category` - FAQ Category Management tests
- `@faq` - FAQ Management tests
- `@school-registration` - School Registration Management tests
- `@school-management` - School Management tests
- `@school-admin` - School Admin feature tests
- `@guest` - Guest User feature tests
- `@sprint3` - All Sprint-3 tests
- `@regression` - Regression test suite
- `@validation` - Validation test scenarios

---

**Document Version:** 1.0  
**Last Updated:** February 9, 2026  
**Sprint:** Sprint-3
