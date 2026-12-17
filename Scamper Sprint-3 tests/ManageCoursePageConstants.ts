import { Page } from "@playwright/test";

export class CourseManagementPageConstants {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Navigation Locators
    COURSE_MENU = () => this.page.getByText('Course', { exact: true });
    MANAGE_COURSE_MENU = () => this.page.getByRole('menuitem', { name: 'Manage Course' }).locator('span');
    
    // Course List Page Locators
    COURSE_LIST_CONTAINER = () => this.page.locator('div.ant-card-body');
    COURSE_NAME_SECTION = () => this.page.locator('div.course-name-section');
    COURSE_NAME_DISPLAY = () => this.page.locator('h4.ant-typography.course-name-title');
    CHAPTER_COUNT_DISPLAY = () => this.page.locator('span.ant-typography.course-value');
    GRADE_DISPLAY = () => this.page.locator('span.ant-tag.ant-tag-has-color.grade-tag');
    VIEW_BUTTON = () => this.page.locator('button[title="View"]');
    EDIT_BUTTON = () => this.page.locator('button[title="Edit"]');
    PAGE_TITLE = () => this.page.locator('h4.ant-typography.page-title');
    
    // Course View Page Locators
    COURSE_TITLE = () => this.page.getByTitle('Manage Course');
    COURSE_DESCRIPTION = () => this.page.locator(".course-value.tiptap-content-view");
    COURSE_GRADES = () => this.page.locator('span.ant-tag.ant-tag-has-color.grade-tag');
    TOTAL_CHAPTERS_COUNT = () => this.page.locator('(//span[contains(@class,"course-value")])[2]');
    SPHERO_URL_BUTTON = () => this.page.getByText('Sphero');
    DURABLES_CONSUMABLES_URL_BUTTON = () => this.page.getByText('Durable Consumable');
    CHAPTER_LIST = () => this.page.locator('h2').filter({ hasText: 'Chapters' });
    CHAPTER_ITEM = () => this.page.locator('div.ant-card.sc-gmgEyz.jmnGFM');
    CHAPTER_NAME = () => this.page.locator('h4.ant-typography.chapter-title');
    CHAPTER_LESSON_COUNT = () => this.page.locator('span.ant-typography.chapter-stat-text', {hasText: 'Lessons'});
    VIEW_CHAPTER_BUTTON = () => this.page.locator('button:has-text("View")');
    ACTIVATE_BUTTON = () => this.page.getByRole('button', { name: 'Active' });
    INACTIVATE_BUTTON = () => this.page.getByRole('button', { name: 'Inactive' });

    // Course Edit Page Locators
    COURSE_NAME_INPUT = () => this.page.locator("//input[@id='name']");
    COURSE_DESCRIPTION_INPUT = () => this.page.locator(".tiptap.ProseMirror.tiptap-editor-content");
    GRADES_INPUT = () => this.page.locator("//input[@id='grade']");
    SPHERO_URL_INPUT = () => this.page.locator("//input[@id='sphero']");
    DURABLES_CONSUMABLES_URL_INPUT = () => this.page.locator("//input[@id='durableConsumableLink']");
    SAVE_BUTTON = () => this.page.getByRole('button', { name: 'Save' });
    SUCCESS_MESSAGE = () => this.page.locator('div').filter({ hasText: 'Course updated successfully.' }).nth(3);
    
    // Back Navigations
    BACK_BUTTON = () => this.page.getByRole('button', { name: /back|arrow/i }).or(this.page.locator('button[aria-label*="back"], button[aria-label*="arrow"]'));
}
