import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class EmployeeListPage extends BasePage {
  private readonly addEmployeeButton: Locator;
  private readonly searchButton: Locator;
  // FIX: confirmed live — search form has NO "First Name"/"Last Name" inputs.
  // It has "Employee Name" (autocomplete) and "Employee Id" (plain text input).
  // Searching by Employee Id is the only reliable text-search approach.
  private readonly employeeNameSearchInput: Locator;
  private readonly employeeIdSearchInput: Locator;
  private readonly tableRows: Locator;
  private readonly noRecordsText: Locator;

  constructor(page: Page) {
    super(page);
    // FIX: confirmed from live DOM — button text is exactly "Add", class oxd-button--secondary
    this.addEmployeeButton = this.page.locator('button.oxd-button--secondary:has-text("Add")');
    // FIX: confirmed — single button[type="submit"] on list page with text "Search"
    this.searchButton = this.page.locator('button[type="submit"]');
    // FIX: "Employee Name" is a typeahead (autocomplete), not a plain text input
    this.employeeNameSearchInput = this.page.locator('.oxd-input-group').filter({ hasText: 'Employee Name' }).locator('input');
    // FIX: "Employee Id" is the plain text input — scoped by label to avoid ambiguity
    this.employeeIdSearchInput = this.page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    // FIX: confirmed rows are .oxd-table-row inside .oxd-table-body (not .oxd-table-card)
    this.tableRows = this.page.locator('.oxd-table-body .oxd-table-row');
    // FIX: confirmed selector from live DOM — span.oxd-text inside .orangehrm-horizontal-padding
    this.noRecordsText = this.page.locator('.orangehrm-horizontal-padding span.oxd-text:text-is("No Records Found")');
  }

  private getRowByName(firstName: string, lastName: string): Locator {
    return this.tableRows.filter({ hasText: `${firstName} ${lastName}` });
  }

  async navigate() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
    await this.waitForPageLoad();
    await this.waitForElement(this.addEmployeeButton);
  }

  async clickAddEmployee() {
    await this.clickAndWait(this.addEmployeeButton);
    await this.page.waitForURL('**/addEmployee**', { timeout: 10000 });
  }

  async searchEmployee(firstName: string, lastName: string) {
    // FIX: Employee Name field is an autocomplete — type and wait for suggestion, then click it
    await this.waitForElement(this.employeeNameSearchInput);
    await this.employeeNameSearchInput.fill(`${firstName} ${lastName}`);
    // Wait for autocomplete dropdown and click the matching option
    const option = this.page.locator('.oxd-autocomplete-dropdown').locator(`span:has-text("${firstName}")`).first();
    try {
      await option.waitFor({ state: 'visible', timeout: 5000 });
      await option.click();
    } catch {
      // If autocomplete doesn't show (name not found), proceed — search will return no results
    }
    await this.clickAndWait(this.searchButton);
    await this.waitForPageLoad();
  }

  async assertEmployeeFound(firstName: string, lastName: string) {
    const row = this.getRowByName(firstName, lastName);
    await expect(row).toBeVisible({ timeout: 10000 });
  }

  async assertEmployeeNotFound() {
    await expect(this.noRecordsText).toBeVisible({ timeout: 10000 });
  }

  async clickEditForEmployee(firstName: string, lastName: string) {
    const row = this.getRowByName(firstName, lastName);
    // FIX: confirmed from live DOM — edit button is first button in action cell
    // markup: <button class="oxd-icon-button ..."><i class="oxd-icon bi-pencil-fill"></i></button>
    const editBtn = row.locator('button').first();
    await this.clickAndWait(editBtn);
    await this.page.waitForURL('**/viewPersonalDetails/**', { timeout: 10000 });
  }

  async clickDeleteForEmployee(firstName: string, lastName: string) {
    const row = this.getRowByName(firstName, lastName);
    // FIX: confirmed — delete button is second button in the action cell
    const deleteBtn = row.locator('button').nth(1);
    await this.clickAndWait(deleteBtn);
    // FIX: confirmed dialog class from live DOM
    await this.page.locator('.orangehrm-dialog-popup').waitFor({ state: 'visible', timeout: 8000 });
  }

  async confirmDelete() {
    // FIX: confirmed from live DOM — class is oxd-button--label-danger, text " Yes, Delete "
    const confirmBtn = this.page.locator('.oxd-button--label-danger');
    await this.clickAndWait(confirmBtn);
    await this.waitForPageLoad();
  }
}