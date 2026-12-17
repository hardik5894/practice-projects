
import { test } from '../fixtures/pom-fixture';
import CommonUtils from '../utils/commonUtils';

test('Login Test', async ({page, loginPage}) => {

    // console.log(process.env.BASE_URL);
    // console.log(process.env.USER_NAME);
    // console.log(process.env.PASSWORD);

    // await loginPage.gotoOrangeHrm();
    // await loginPage.loginOrangeHrm('Admin', 'admin123');

    const commonUtilsObj = new CommonUtils();
    // commonUtilsObj.encryptData('admin123');

    const decryptedUsername = commonUtilsObj.decryptData(process.env.USER_NAME!);
    const decryptedPassword = commonUtilsObj.decryptData(process.env.PASSWORD!);

    await loginPage.gotoOrangeHrm();
    await loginPage.loginOrangeHrm('decryptedUsername', 'decryptedPassword');
});