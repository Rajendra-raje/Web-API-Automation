import { chromium } from '@playwright/test';
import { config } from '../src/utils/config';

async function globalSetup() {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(config.credentials.username);
    await page.getByPlaceholder('Password').fill(config.credentials.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/dashboard**', { timeout: 15000 });

    // FIX: path matches what's in playwright.config.ts
    await page.context().storageState({ path: 'tests/.auth/session.json' });
    await browser.close();
    console.log('✅ Global login done, session saved');
}

export default globalSetup;