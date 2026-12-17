import { LoginPageConstants } from './LoginPageConstants';
import { test, Page, expect} from '@playwright/test';

export class FormConfigurationConstants {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }

    // Form Configuration Page Locators
    formConfigurationMenu = () => this.page.getByText('Form Configuration');
    formConfigurationSearchInputField = () => this.page.getByRole('searchbox', { name: 'Search' });
    formNameColumn = () => this.page.getByRole('button', { name: 'Form', exact: true });

}
