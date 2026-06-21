import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) { }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async waitForElement(locator: Locator, timeout = 15000) {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async clickAndWait(locator: Locator) {
    await this.waitForElement(locator);
    await locator.click();
  }

  async fillField(locator: Locator, value: string) {
    await this.waitForElement(locator);
    await locator.clear();
    await locator.fill(value);
  }

  async assertText(locator: Locator, expected: string) {
    await expect(locator).toContainText(expected, { timeout: 10000 });
  }

  async assertVisible(locator: Locator) {
    await expect(locator).toBeVisible({ timeout: 10000 });
  }

  async assertNotVisible(locator: Locator) {
    await expect(locator).not.toBeVisible({ timeout: 10000 });
  }
}