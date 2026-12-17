import { test } from '@playwright/test';
import { allure } from 'allure-playwright';
import { LoginPageObjects } from '../page-objects/LoginPageObjects';
import { CourseManagementPageObjects } from '../page-objects/ManageCoursePageObjects';
import ManageCourseTestdata from '../test-data/ManageCourseTestdata.json';

test.describe('Manage Course - Super Admin', () => {
    test.beforeEach(async ({ page, context }) => {
        test.setTimeout(60000);
        allure.epic('Super Admin');
        allure.feature('Course Management');
        
        const loginPage = new LoginPageObjects(page, context);
        await loginPage.openAdminLoginPage();
        await loginPage.adminLogin(
            ManageCourseTestdata.superAdmin.username,
            ManageCourseTestdata.superAdmin.password
        );
    });

    test('Verify fixed list of courses is displayed for Super Admin', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Course List Display');
        allure.severity('critical');
        allure.description('Verify that Super Admin can view the fixed list of courses configured in the backend');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.verifyCourseListDisplayed();
        await coursePage.verifyNoAddButton();
        await coursePage.verifyAllCoursesListDetails();
    });

    test('Verify course list displays Title and number of Chapters correctly', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Course List Display');
        allure.severity('normal');
        allure.description('Verify that course list displays correct title and chapter count for each course');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.verifyCourseDetailsInList(
            ManageCourseTestdata.courseManagement.testCourseName,
            ManageCourseTestdata.courseManagement.testChapterCount
        );
    });

    test('Verify View Course page loads all course details', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('View Course');
        allure.severity('normal');
        allure.description('Verify that clicking View displays all course details including title, description, grades, chapters, and URLs');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickViewCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.verifyCourseViewDetails();
    });

    test('Verify chapters list shows name, description, thumbnail, lesson count', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('View Course');
        allure.severity('normal');
        allure.description('Verify that chapter list displays all required details: name, description, thumbnail, and lesson count');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickViewCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.verifyChapterListDisplays(ManageCourseTestdata.courseManagement.testChapterName);
    });

    test('Verify Super Admin can edit course name', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course');
        allure.severity('normal');
        allure.description('Verify that Super Admin can successfully edit and save course name');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editCourseName(ManageCourseTestdata.courseManagement.updatedCourseName);
        await coursePage.saveCourseChanges();
        await coursePage.verifySuccessMessage();
    });

    test('Verify course name is mandatory', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course Validation');
        allure.severity('normal');
        allure.description('Verify that course name field validation prevents saving empty course name');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editCourseName(ManageCourseTestdata.courseManagement.emptyCourseName);
        await coursePage.saveCourseChanges();
        await coursePage.verifyValidationError('course name');
    });

    test('Verify max length validation for course name', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course Validation');
        allure.severity('normal');
        allure.description('Verify that course name field validates maximum length constraint');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editCourseName(ManageCourseTestdata.courseManagement.longCourseName);
        await coursePage.saveCourseChanges();
        await coursePage.verifyValidationError();
    });

    test('Verify course description edit functionality', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course');
        allure.severity('normal');
        allure.description('Verify that Super Admin can edit and save course description');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editCourseDescription(ManageCourseTestdata.courseManagement.updatedCourseDescription);
        await coursePage.saveCourseChanges();
        await coursePage.verifySuccessMessage();
    });

    test('Verify course description is mandatory', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course Validation');
        allure.severity('normal');
        allure.description('Verify that course description field validation prevents saving empty description');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editCourseDescription(ManageCourseTestdata.courseManagement.emptyCourseDescription);
        await coursePage.saveCourseChanges();
        await coursePage.verifyValidationError('description');
    });

    test('Verify grades field allows text input', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course');
        allure.severity('normal');
        allure.description('Verify that grades field accepts text input and saves successfully');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editGrades(ManageCourseTestdata.courseManagement.testGrades);
        await coursePage.saveCourseChanges();
        await coursePage.verifySuccessMessage();
    });

    test('Verify Sphero URL accepts valid URL', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course');
        allure.severity('normal');
        allure.description('Verify that Sphero URL field accepts valid URL format and saves successfully');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editSpheroURL(ManageCourseTestdata.courseManagement.validSpheroURL);
        await coursePage.saveCourseChanges();
        await coursePage.verifySuccessMessage();
    });

    test('Verify invalid URL validation for Sphero', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course Validation');
        allure.severity('normal');
        allure.description('Verify that Sphero URL field validates URL format and rejects invalid URLs');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editSpheroURL(ManageCourseTestdata.courseManagement.invalidURL);
        await coursePage.saveCourseChanges();
        await coursePage.verifyValidationError();
    });

    test('Verify Durable Consumables URL validation', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course Validation');
        allure.severity('normal');
        allure.description('Verify that Durables & Consumables URL field validates URL format');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editDurablesConsumablesURL(ManageCourseTestdata.courseManagement.invalidDurablesConsumablesURL);
        await coursePage.saveCourseChanges();
        await coursePage.verifyValidationError();
    });

    test('Verify Sphero URL button redirects correctly', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('View Course');
        allure.severity('normal');
        allure.description('Verify that clicking Sphero URL button redirects to the configured Sphero URL');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickViewCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.verifySpheroURLButtonRedirects('sphero');
    });

    test('Verify Durables & Consumables URL button redirects correctly', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('View Course');
        allure.severity('normal');
        allure.description('Verify that clicking Durables & Consumables URL button redirects to the configured URL');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickViewCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.verifyDurablesConsumablesURLButtonRedirects('durables');
    });

    test('Verify Super Admin can activate inactive course', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Activate/Inactivate Course');
        allure.severity('normal');
        allure.description('Verify that Super Admin can successfully activate an inactive course');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickActivateCourse(ManageCourseTestdata.courseManagement.inactiveCourseName);
        await coursePage.verifySuccessMessage();
    });

    test('Verify course cannot be inactivated if assigned to School Admin', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Activate/Inactivate Course');
        allure.severity('critical');
        allure.description('Verify that system prevents inactivation of course when School Admin has access to it');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickInactivateCourse(ManageCourseTestdata.courseManagement.assignedCourseName);
        await coursePage.verifyValidationError();
    });

    test('Verify no-edit option for chapter count', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course');
        allure.severity('normal');
        allure.description('Verify that chapter count field is read-only and cannot be edited');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.verifyChapterCountReadOnly();
    });

    test('Verify cancel button discards changes', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course');
        allure.severity('normal');
        allure.description('Verify that clicking Cancel button discards unsaved changes');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editCourseName('Test Cancel');
        await coursePage.cancelCourseChanges();
        await coursePage.verifyCourseDetailsInList(ManageCourseTestdata.courseManagement.testCourseName);
    });

    test('Verify search by course name functionality', { 
tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Course List Display');
        allure.severity('normal');
        allure.description('Verify that search functionality filters courses by name');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.searchCourse(ManageCourseTestdata.courseManagement.searchTerm);
        await coursePage.verifyCourseDetailsInList(ManageCourseTestdata.courseManagement.testCourseName);
    });

    test('Verify search with no results message', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Course List Display');
        allure.severity('normal');
        allure.description('Verify that search displays appropriate message when no results found');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.searchCourse(ManageCourseTestdata.courseManagement.nonExistentSearchTerm);
        const noResultsMessage = page.getByText(/no.*results|no.*data|no.*found/i);
        await coursePage.waitUntilLocatorVisible(noResultsMessage);
    });

    test('Verify course name with special characters', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Edit Course');
        allure.severity('normal');
        allure.description('Verify that course name field accepts special characters');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickEditCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.editCourseName(ManageCourseTestdata.courseManagement.courseNameWithSpecialChars);
        await coursePage.saveCourseChanges();
        await coursePage.verifySuccessMessage();
    });

    test('Verify empty course list message displayed', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('Course List Display');
        allure.severity('normal');
        allure.description('Verify that empty state message is displayed when no courses exist');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.verifyEmptyCourseListMessage();
    });

    test('Verify course with zero chapters display', { 
        tag: ['@manage-course', '@regression'] 
    }, async ({ page, context }) => {
        test.setTimeout(60000);
        allure.story('View Course');
        allure.severity('normal');
        allure.description('Verify that course with zero chapters displays correctly');
        
        const coursePage = new CourseManagementPageObjects(page, context);
        await coursePage.navigateToManageCoursePage();
        await coursePage.clickViewCourse(ManageCourseTestdata.courseManagement.testCourseName);
        await coursePage.verifyCourseWithZeroChapters();
    });
});
