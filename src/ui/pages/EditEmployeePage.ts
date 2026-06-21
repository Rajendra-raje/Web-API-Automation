import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class EditEmployeePage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly saveButton: Locator;
  private readonly successToast: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = this.page.locator('input[name="firstName"]');
    // FIX: confirmed from live DOM — two submit buttons exist on this page:
    // index 0 is inside .orangehrm-edit-employee-content (Personal Details)
    // index 1 is inside .orangehrm-custom-fields
    // Scope to the Personal Details form to always hit the right one
    this.saveButton = this.page.locator('.orangehrm-edit-employee-content button[type="submit"]').first();
    this.successToast = this.page.locator('.oxd-toast');
  }

  async assertOnEditPage() {
    // FIX: confirmed URL pattern from live navigation
    await expect(this.page).toHaveURL(/viewPersonalDetails/, { timeout: 10000 });
    await this.waitForElement(this.firstNameInput);
  }

  async updateFirstName(updatedFirstName: string) {
    await this.waitForElement(this.firstNameInput);
    // FIX: triple-click is reliable cross-platform; replaces Meta+A/Ctrl+A/Backspace combo
    await this.firstNameInput.click({ clickCount: 3 });
    await this.firstNameInput.fill(updatedFirstName);
  }

  async saveChanges() {
    await this.clickAndWait(this.saveButton);
    // FIX: wait for toast to appear before assertUpdateSuccess checks it
    await this.successToast.waitFor({ state: 'visible', timeout: 8000 });
  }

  async assertUpdateSuccess() {
    await expect(this.successToast).toContainText('Successfully Updated');
  }
}