import test, { BrowserContext, Page, expect } from "@playwright/test";
import { ProfilePageConstants } from "../page-constants/ProfilePageConstants";
import { ActionUtils } from "../utils/action-utils";

export class ProfilePageObjects extends ActionUtils {
    page: Page;
    context: BrowserContext;
    profilePageConstants: ProfilePageConstants;

    constructor(page: Page, context: BrowserContext) {
        super(page, context);
        this.page = page;
        this.context = context;
        this.profilePageConstants = new ProfilePageConstants(page);
    }

    // Navigate to Profile page
    async navigateToProfilePage() {
        await test.step('Navigate to Profile page', async () => {
            await this.click(this.profilePageConstants.PROFILE_MENU());
            await this.waitForActionToComplete();
        });
    }

    // View profile details
    async viewProfileDetails() {
        await test.step('View profile details', async () => {
            await this.waitUntilLocatorVisible(this.profilePageConstants.PROFILE_NAME());
            await this.waitUntilLocatorVisible(this.profilePageConstants.PROFILE_EMAIL());
        });
    }

    // Get profile name
    async getProfileName(): Promise<string> {
        await test.step('Get profile name', async () => {
            return await this.getText(this.profilePageConstants.PROFILE_NAME());
        });
    }

    // Get profile email
    async getProfileEmail(): Promise<string> {
        await test.step('Get profile email', async () => {
            return await this.getText(this.profilePageConstants.PROFILE_EMAIL());
        });
    }

    // Get profile phone
    async getProfilePhone(): Promise<string> {
        await test.step('Get profile phone', async () => {
            return await this.getText(this.profilePageConstants.PROFILE_PHONE());
        });
    }

    // Click Edit Profile button
    async clickEditProfileButton() {
        await test.step('Click Edit Profile button', async () => {
            await this.click(this.profilePageConstants.EDIT_PROFILE_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Update first name
    async updateFirstName(firstName: string) {
        await test.step('Update first name', async () => {
            await this.fill(this.profilePageConstants.FIRST_NAME_INPUT(), firstName);
        });
    }

    // Update last name
    async updateLastName(lastName: string) {
        await test.step('Update last name', async () => {
            await this.fill(this.profilePageConstants.LAST_NAME_INPUT(), lastName);
        });
    }

    // Update phone with country code
    async updateProfilePhone(countryCode: string, phone: string) {
        await test.step('Update profile phone', async () => {
            // Select country code if provided
            if (countryCode) {
                await this.selectByValue(this.profilePageConstants.PHONE_COUNTRY_CODE_DROPDOWN(), countryCode);
            }
            // Fill phone number
            await this.fill(this.profilePageConstants.PHONE_INPUT(), phone);
        });
    }

    // Verify email field is disabled
    async verifyEmailFieldIsDisabled() {
        await test.step('Verify email field is disabled', async () => {
            const emailField = this.profilePageConstants.EMAIL_INPUT();
            const isDisabled = await emailField.isDisabled();
            expect(isDisabled, 'Email field should be disabled').toBe(true);
        });
    }

    // Verify user role field is disabled/read-only
    async verifyUserRoleFieldIsDisabled() {
        await test.step('Verify user role field is disabled', async () => {
            const userRoleField = this.profilePageConstants.USER_ROLE_DROPDOWN();
            const isDisabled = await userRoleField.isDisabled();
            expect(isDisabled, 'User Role field should be disabled').toBe(true);
        });
    }

    // Save profile changes
    async saveProfile() {
        await test.step('Save profile changes', async () => {
            await this.click(this.profilePageConstants.SAVE_BUTTON());
            await this.waitForActionToComplete();
        });
    }

    // Complete edit profile flow
    async editProfile(profileData: { firstName?: string; lastName?: string; phone?: string; countryCode?: string }) {
        await test.step('Edit profile', async () => {
            await this.clickEditProfileButton();
            
            if (profileData.firstName) {
                await this.updateFirstName(profileData.firstName);
            }
            if (profileData.lastName) {
                await this.updateLastName(profileData.lastName);
            }
            if (profileData.phone) {
                await this.updateProfilePhone(profileData.countryCode || '+1', profileData.phone);
            }
            
            // Verify non-editable fields
            await this.verifyEmailFieldIsDisabled();
            await this.verifyUserRoleFieldIsDisabled();
            
            await this.saveProfile();
        });
    }

    // Verify profile updated successfully
    async verifyProfileUpdated() {
        await test.step('Verify profile updated successfully', async () => {
            await this.waitUntilLocatorVisible(this.profilePageConstants.SUCCESS_MESSAGE());
        });
    }
}
