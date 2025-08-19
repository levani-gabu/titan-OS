import { test, expect } from '@playwright/test';
import { AppsPage } from '../pages/apps.page.js';
import { HomePage } from '../pages/home.page.js';

test.describe('Apps → Add to Home favourites', () => {
  test('can add an app to favourites from Apps page', async ({ page }) => {
    const apps = new AppsPage(page);
    const home = new HomePage(page);

    await test.step('Open Apps page', async () => {
      await apps.open();
    });

    await test.step('Add app to favourites via context menu', async () => {
      // TODO: pick a real app present in your environment
      await apps.addAppToFavourites('YouTube');
    });

    await test.step('Verify app appears in Home favourites', async () => {
      await home.open();
      await expect(home.tileByName('YouTube')).toBeVisible();
    });
  });
});
