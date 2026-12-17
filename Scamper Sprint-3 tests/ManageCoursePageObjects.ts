import { BrowserContext, Page, expect } from "@playwright/test";
import { CourseManagementPageConstants } from "../page-constants/ManageCoursePageConstants.js";
import { ActionUtils } from "../utils/action-utils";

export class CourseManagementPageObjects extends ActionUtils {
    page: Page;
    context: BrowserContext;
    coursePageConstants: CourseManagementPageConstants;

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.page = page;
        this.context = context;
        this.coursePageConstants = new CourseManagementPageConstants(page);
    }

    // Navigate to Manage Course page
    async navigateToManageCoursePage() {
        await this.click(this.coursePageConstants.COURSE_MENU());
        await this.click(this.coursePageConstants.MANAGE_COURSE_MENU());
        await this.waitForActionToComplete();
    }

    // Verify course list is displayed
    async verifyCourseListDisplayed() {
        await this.waitUntilLocatorVisible(this.coursePageConstants.COURSE_LIST_CONTAINER());
    }

    // Verify no Add button is present
    async verifyNoAddButton() {
        const addButton = this.page.getByRole('button', { name: /add/i });
        const isVisible = await this.isElementVisible(addButton, 2000);
        expect.soft(isVisible, 'Add button should not be visible').toBe(false);
    }

    // Verify course details in list (Title and Chapter count)
    async verifyCourseDetailsInList(courseName: string, expectedChapterCount?: number) {
        const courseCard = this.page.locator(`.ant-col:has-text("${courseName}")`).filter({ has: this.page.locator('.course-name-section') });
        await this.waitUntilLocatorVisible(courseCard);
        
        if (expectedChapterCount !== undefined) {
            const chapterCountText = await this.getText(courseCard.getByText(/Chapter/i));
            expect.soft(chapterCountText).toContain(String(expectedChapterCount));
        }
    }

    // Verify that all visible courses in the grid have mandatory details
    async verifyAllCoursesListDetails() {
        const courseCards = this.page
            .locator('.ant-col')
            .filter({ has: this.coursePageConstants.COURSE_NAME_SECTION() });

        const count = await courseCards.count();
        expect.soft(count, 'At least one course should be visible in Manage Course list').toBeGreaterThan(0);

        for (let index = 0; index < count; index++) {
            const card = courseCards.nth(index);

            await this.waitUntilLocatorVisible(card);

            const name = (await this.getText(card.locator('h4.ant-typography.course-name-title'))).trim();
            expect.soft(name.length, 'Course name should not be empty').toBeGreaterThan(0);

            const grade = (await this.getText(card.locator('span.ant-tag.ant-tag-has-color.grade-tag'))).trim();
            expect.soft(grade.length, 'Course grade should not be empty').toBeGreaterThan(0);

            const chapterText = (await this.getText(card.getByText(/Chapter/i))).trim();
            expect.soft(chapterText, 'Chapter count text should be present').toMatch(/Chapter/i);

            await expect
                .soft(card.locator('button[title="View"]'), 'View button should be visible for every course')
                .toBeVisible();
            await expect
                .soft(card.locator('button[title="Edit"]'), 'Edit button should be visible for every course')
                .toBeVisible();
        }
    }

    // Click View button for a course
    async clickViewCourse(courseName: string) {
        const courseCard = this.page.locator(`.ant-col:has-text("${courseName}")`).filter({ has: this.page.locator('.course-name-section') });
        await this.click(courseCard.locator('button[title="View"]'));
        await this.waitForActionToComplete();
    }

    // Verify course view page displays all details
    async verifyCourseViewDetails() {
        await this.waitUntilLocatorVisible(this.coursePageConstants.COURSE_TITLE());
        await this.waitUntilLocatorVisible(this.coursePageConstants.COURSE_DESCRIPTION());
        await this.waitUntilLocatorVisible(this.coursePageConstants.COURSE_GRADES());
        await this.waitUntilLocatorVisible(this.coursePageConstants.TOTAL_CHAPTERS_COUNT());
    }

    // Verify chapter list displays correctly
    async verifyChapterListDisplays(chapterName: string) {
        const chapterItem = this.coursePageConstants
            .CHAPTER_ITEM()
            .filter({ hasText: chapterName });
        await this.waitUntilLocatorVisible(chapterItem);

        const chapterNameLocator = this.coursePageConstants
            .CHAPTER_NAME()
            .filter({ hasText: chapterName });
        await this.waitUntilLocatorVisible(chapterNameLocator);
    }

    // Click Edit button for a course
    async clickEditCourse(courseName: string) {
        const courseCard = this.page.locator(`.ant-col:has-text("${courseName}")`).filter({ has: this.page.locator('.course-name-section') });
        await this.click(courseCard.locator('button[title="Edit"]'));
        await this.waitForActionToComplete();
    }

    // Edit course name
    async editCourseName(newName: string) {
        await this.fill(this.coursePageConstants.COURSE_NAME_INPUT(), newName);
    }

    // Edit course description
    async editCourseDescription(description: string) {
        await this.fill(this.coursePageConstants.COURSE_DESCRIPTION_INPUT(), description);
    }

    // Edit grades
    async editGrades(grades: string) {
        await this.fill(this.coursePageConstants.GRADES_INPUT(), grades);
    }

    // Edit Sphero URL
    async editSpheroURL(url: string) {
        await this.fill(this.coursePageConstants.SPHERO_URL_INPUT(), url);
    }

    // Edit Durables & Consumables URL
    async editDurablesConsumablesURL(url: string) {
        await this.fill(this.coursePageConstants.DURABLES_CONSUMABLES_URL_INPUT(), url);
    }

    // Verify chapter count field is read-only
    async verifyChapterCountReadOnly() {
        const chapterCountField = this.coursePageConstants.CHAPTER_COUNT_DISPLAY();
        const isDisabled = await chapterCountField.isDisabled().catch(() => false);
        const isReadOnly = (await chapterCountField.getAttribute('readonly')) !== null;
        expect.soft(isDisabled || isReadOnly, 'Chapter count should be read-only').toBeTruthy();
    }

    // Save course changes
    async saveCourseChanges() {
        await this.click(this.coursePageConstants.SAVE_BUTTON());
        await this.waitForActionToComplete();
    }

    // Cancel course changes
    async cancelCourseChanges() {
        await this.click(this.page.getByRole('button', { name: /cancel/i }));
        await this.waitForActionToComplete();
    }

    // Verify success message
    async verifySuccessMessage() {
        await this.waitUntilLocatorVisible(this.coursePageConstants.SUCCESS_MESSAGE());
    }

    // Verify validation error
    async verifyValidationError(fieldName?: string) {
        if (fieldName) {
            const fieldError = this.page
                .locator('.ant-form-item-explain-error')
                .filter({ hasText: new RegExp(fieldName, 'i') });
            await this.waitUntilLocatorVisible(fieldError);
        } else {
            const genericError = this.page.locator('.ant-form-item-explain-error, .ant-message-error');
            await this.waitUntilLocatorVisible(genericError);
        }
    }

    // Click Activate button
    async clickActivateCourse(courseName: string) {
        const courseCard = this.page.locator(`.ant-col:has-text("${courseName}")`).filter({ has: this.page.locator('.course-name-section') });
        await this.click(courseCard.locator('button[title="Activate"]'));
        await this.waitForActionToComplete();
    }

    // Click Inactivate button
    async clickInactivateCourse(courseName: string) {
        const courseCard = this.page.locator(`.ant-col:has-text("${courseName}")`).filter({ has: this.page.locator('.course-name-section') });
        await this.click(courseCard.locator('button[title="Inactivate"]'));
        await this.waitForActionToComplete();
    }

    // Verify course is not visible in list
    async verifyCourseNotVisible(courseName: string) {
        const courseCard = this.page.locator(`.ant-col:has-text("${courseName}")`).filter({ has: this.page.locator('.course-name-section') });
        await this.waitUntilLocatorInvisible(courseCard, 3000, true);
    }

    // Search for course
    async searchCourse(searchTerm: string) {
        const searchInput = this.page.locator('input[placeholder*="Search" i], input[type="search"]');
        await this.fill(searchInput, searchTerm);
        await this.waitForActionToComplete();
    }

    // Verify loading indicator
    async verifyLoadingIndicator() {
        const loader = this.page.locator('.ant-spin, .ant-spin-dot');
        const isVisible = await this.isElementVisible(loader, 2000);
        expect.soft(isVisible, 'Loading indicator should be visible').toBe(true);
    }

    // Verify Sphero URL button redirects
    async verifySpheroURLButtonRedirects(expectedURL: string) {
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.click(this.coursePageConstants.SPHERO_URL_BUTTON())
        ]);
        await newPage.waitForLoadState('load');
        const currentURL = newPage.url();
        expect.soft(currentURL, 'Should redirect to Sphero URL').toContain(expectedURL);
        await newPage.close();
    }

    // Verify Durables & Consumables URL button redirects
    async verifyDurablesConsumablesURLButtonRedirects(expectedURL: string) {
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.click(this.coursePageConstants.DURABLES_CONSUMABLES_URL_BUTTON())
        ]);
        await newPage.waitForLoadState('load');
        const currentURL = newPage.url();
        expect.soft(currentURL, 'Should redirect to Durables & Consumables URL').toContain(expectedURL);
        await newPage.close();
    }

    // Verify empty course list message
    async verifyEmptyCourseListMessage() {
        await this.waitUntilLocatorVisible(this.page.getByText(/no.*courses|empty|no.*data/i));
    }

    // Verify course with zero chapters display
    async verifyCourseWithZeroChapters() {
        await this.waitUntilLocatorVisible(this.page.getByText(/0.*chapters|no.*chapters/i), 3000, true);
    }
}
