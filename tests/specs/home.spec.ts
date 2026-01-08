import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('Playwright home page title', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await expect(page).toHaveTitle(/Playwright/);
});

test('Get started navigation works', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.clickGetStarted();
  await expect(home.installationHeading).toBeVisible();
});
