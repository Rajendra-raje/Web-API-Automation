import { test } from '@playwright/test';
import { EmployeeListPage } from '../../src/ui/pages/employeeListPage';
import { AddEmployeePage } from '../../src/ui/pages/AddEmployeePage';
import { EditEmployeePage } from '../../src/ui/pages/EditEmployeePage';
import { DataGenerator, EmployeeData } from '../../src/utils/dataGenerator';

const employee1: EmployeeData = DataGenerator.generateEmployee();
const employee2: EmployeeData = DataGenerator.generateEmployee();
const updatedFirstName = `Updated_${employee1.firstName}`;

test.describe.configure({ mode: 'serial' });

test.describe('OrangeHRM Employee Management', () => {

    test('Step 1: Verify session is active', async ({ page }) => {
        // Session already loaded via storageState — just confirm dashboard is accessible
        await page.goto('/web/index.php/dashboard/index');
        await page.waitForURL('**/dashboard**', { timeout: 10000 });
        console.log('✅ Session active, already logged in');
    });

    test('Step 2: Create Employee 1', async ({ page }) => {
        const employeeListPage = new EmployeeListPage(page);
        const addEmployeePage = new AddEmployeePage(page);

        await employeeListPage.navigate();
        await employeeListPage.clickAddEmployee();
        await addEmployeePage.fillEmployeeDetails(employee1);
        await addEmployeePage.saveEmployee();
        await addEmployeePage.assertSaveSuccess();
        console.log(`✅ Employee 1 created: ${employee1.firstName} ${employee1.lastName}`);
    });

    test('Step 3: Create Employee 2', async ({ page }) => {
        const employeeListPage = new EmployeeListPage(page);
        const addEmployeePage = new AddEmployeePage(page);

        await employeeListPage.navigate();
        await employeeListPage.clickAddEmployee();
        await addEmployeePage.fillEmployeeDetails(employee2);
        await addEmployeePage.saveEmployee();
        await addEmployeePage.assertSaveSuccess();
        console.log(`✅ Employee 2 created: ${employee2.firstName} ${employee2.lastName}`);
    });

    test('Step 4: Search and validate Employee 1', async ({ page }) => {
        const employeeListPage = new EmployeeListPage(page);

        await employeeListPage.navigate();
        await employeeListPage.searchEmployee(employee1.firstName, employee1.lastName);
        await employeeListPage.assertEmployeeFound(employee1.firstName, employee1.lastName);
        console.log(`✅ Employee 1 found: ${employee1.firstName} ${employee1.lastName}`);
    });

    test('Step 5: Search and validate Employee 2', async ({ page }) => {
        const employeeListPage = new EmployeeListPage(page);

        await employeeListPage.navigate();
        await employeeListPage.searchEmployee(employee2.firstName, employee2.lastName);
        await employeeListPage.assertEmployeeFound(employee2.firstName, employee2.lastName);
        console.log(`✅ Employee 2 found: ${employee2.firstName} ${employee2.lastName}`);
    });

    test('Step 6: Update Employee 1 details', async ({ page }) => {
        const employeeListPage = new EmployeeListPage(page);
        const editEmployeePage = new EditEmployeePage(page);

        await employeeListPage.navigate();
        await employeeListPage.searchEmployee(employee1.firstName, employee1.lastName);
        await employeeListPage.clickEditForEmployee(employee1.firstName, employee1.lastName);
        await editEmployeePage.assertOnEditPage();
        await editEmployeePage.updateFirstName(updatedFirstName);
        await editEmployeePage.saveChanges();
        await editEmployeePage.assertUpdateSuccess();

        await employeeListPage.navigate();
        await employeeListPage.searchEmployee(updatedFirstName, employee1.lastName);
        await employeeListPage.assertEmployeeFound(updatedFirstName, employee1.lastName);
        console.log(`✅ Employee 1 updated: ${updatedFirstName} ${employee1.lastName}`);
    });

    test('Step 7: Delete Employee 1 and validate deletion', async ({ page }) => {
        const employeeListPage = new EmployeeListPage(page);

        await employeeListPage.navigate();
        await employeeListPage.searchEmployee(updatedFirstName, employee1.lastName);
        await employeeListPage.clickDeleteForEmployee(updatedFirstName, employee1.lastName);
        await employeeListPage.confirmDelete();

        await employeeListPage.searchEmployee(updatedFirstName, employee1.lastName);
        await employeeListPage.assertEmployeeNotFound();
        console.log('✅ Employee 1 deleted and validated');
    });

    test('Step 8: Verify Employee 2 remains unaffected', async ({ page }) => {
        const employeeListPage = new EmployeeListPage(page);

        await employeeListPage.navigate();
        await employeeListPage.searchEmployee(employee2.firstName, employee2.lastName);
        await employeeListPage.assertEmployeeFound(employee2.firstName, employee2.lastName);
        console.log(`✅ Employee 2 still exists: ${employee2.firstName} ${employee2.lastName}`);
    });
});