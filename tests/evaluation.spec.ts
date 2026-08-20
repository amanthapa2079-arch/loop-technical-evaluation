import { test, expect } from '@playwright/test';
import testData from './testData.json';

test.describe('Loop Technical Evaluation', () => {

  test.beforeEach(async ({ page }) => {
    // 1. Navigate to the demo app
    await page.goto('https://create-asana-like-pr-39y5.bolt.host/');

    // 2. Fill login credentials using exact element IDs
    await page.fill('#username', 'admin');
    await page.fill('#password', 'password123');

    // 3. Click the Sign In button
    await page.click('button[type="submit"]');

    // 4. Wait for the main app board to load
    await page.waitForLoadState('networkidle');
  });

  for (const data of testData) {
    test(`Test Case ${data.id}: Verify task "${data.taskName}"`, async ({ page }) => {
      // Navigate to the target project tab (e.g. Web Application or Mobile Application)
      await page.click(`h2:has-text("${data.appName}"), button:has-text("${data.appName}")`);

      // Locate the card title specifically on the board
      const taskCard = page.locator(`h3:has-text("${data.taskName}")`);
      await expect(taskCard).toBeVisible();

      // Verify each tag label associated with the task
      for (const tag of data.tags) {
        await expect(page.locator(`span:has-text("${tag}")`).first()).toBeVisible();
      }
    });
  }
});