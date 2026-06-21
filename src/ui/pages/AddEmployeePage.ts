import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { EmployeeData } from '../../utils/dataGenerator';

export class AddEmployeePage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly employeeIdInput: Locator;
  private readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    // FIX: confirmed from live DOM — name attributes exist on these inputs
    this.firstNameInput = this.page.locator('input[name="firstName"]');
    this.lastNameInput = this.page.locator('input[name="lastName"]');
    // FIX: Employee ID is the only input inside .oxd-grid-2 (confirmed live)
    this.employeeIdInput = this.page.locator('.oxd-grid-2 .oxd-input');
    // FIX: confirmed button text is "Save", type="submit", class includes oxd-button--secondary
    this.saveButton = this.page.locator('button[type="submit"].oxd-button--secondary');
  }

  async fillEmployeeDetails(data: EmployeeData) {
    await this.waitForElement(this.firstNameInput);
    await this.fillField(this.firstNameInput, data.firstName);
    await this.fillField(this.lastNameInput, data.lastName);
    if (data.employeeId) {
      // FIX: triple-click to select existing auto-generated ID, then replace
      await this.employeeIdInput.click({ clickCount: 3 });
      await this.employeeIdInput.fill(data.employeeId);
    }
  }

  async saveEmployee() {
    await this.clickAndWait(this.saveButton);
    // FIX: confirmed redirect goes to viewPersonalDetails/empNumber/{id}
    await this.page.waitForURL('**/viewPersonalDetails/**', { timeout: 20000 });
  }

  async assertSaveSuccess() {
    // FIX: toast disappears fast — assert via URL redirect which is reliable
    await expect(this.page).toHaveURL(/viewPersonalDetails/, { timeout: 10000 });
  }
}