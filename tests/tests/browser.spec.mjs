import { test, expect } from '@playwright/test';

test('laboratory and journal', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('#flux'))
    .toHaveText('1361.0 W/m²');

  await page.locator('#area').fill('4');

  await expect(page.locator('#power'))
    .toHaveText('Panel power: 1088.8 W');

  await page.locator('#record').click();

  await expect(page.locator('#entries'))
    .toContainText('5.444 kWh');

  await page.reload();

  await expect(page.locator('#entries'))
    .toContainText('5.444 kWh');

  await page.locator('#kp').selectOption('7');

  await expect(page.locator('#weatherTitle'))
    .toContainText('G3');
});
