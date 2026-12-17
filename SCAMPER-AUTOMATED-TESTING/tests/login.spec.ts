import { test } from "@playwright/test";
import { LoginPageObjects } from "../page-objects/LoginPageObjects";
import testdata from "../test-data/media/login-data.json";

test("Verify Admin Login with valid credentials", async ({ page, context}) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page, context);
    await loginPage.openAdminLoginPage();
    await loginPage.adminLogin(testdata.validAdminUser.username, testdata.validAdminUser.password);
});

test("Verify School Admin Login with valid credentials", async ({ page, context}) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page, context);
    await loginPage.openSchoolAdminLoginPage();
    await loginPage.schoolAdminLogin(testdata.validSchoolAdminUser.username, testdata.validSchoolAdminUser.password);
});

test("Verify Teacher Login with valid credentials", async ({ page, context}) => {
    test.setTimeout(60000);
    const loginPage = new LoginPageObjects(page, context);
    await loginPage.openTeacherLoginPage();
    await loginPage.teacherLogin(testdata.validTeacherUser.username, testdata.validTeacherUser.password);
});