import { test, expect } from '@playwright/test';
import { AppsPage } from '../pages/apps.page.js';
import { HomePage } from '../pages/home.page.js';

test.describe('Apps → Add to Home favourites', () => {
   test.describe.configure({ mode: 'serial' });// not parallelize this block

  test('can add an app to favourites from Apps page', async ({ page }) => {
    const apps = new AppsPage(page);
    const home = new HomePage(page);
    const appTile = 'Crunchyroll';

    await test.step('Prerequisite - delete appTile from favorite if exist', async () => {
      await home.open();
      if (await home.isFavouritePresent(appTile)) {
        await home.deleteFavouriteByName(appTile);
      }
      await home.open();
      await expect(home.tileByName(appTile)).toBeHidden();
    });

    await test.step('Open Apps page', async () => {
      await apps.open();
    });

    await test.step('Add app to favourites via context menu', async () => {
      await apps.addAppToFavourites(appTile);
    });

    await test.step('Verify app appears in Home favourites', async () => {
      await home.open();
      await expect(home.tileByName(appTile)).toBeVisible();
    });

    await test.step('Delete added favourite app', async () => {
      await home.open();
      if (await home.isFavouritePresent(appTile)) {
        await home.deleteFavouriteByName(appTile);
      }
    });

    await test.step('Verify app NOT appears in Home favourites', async () => {
      await apps.open();
      await home.open();
      await expect(home.tileByName(appTile)).toBeHidden();
    });
  });
});
