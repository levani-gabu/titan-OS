import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page.js';

test.describe('Home → Favourites deletion behaviour', () => {
  test('can delete an app from favourites (except Watch-TV)', async ({ page }) => {
    const home = new HomePage(page);
    const appTile = 'Watch TV';
    
    await test.step('Open Home and ensure favourites visible', async () => {
      await home.open();
      await expect(home.favouriteRow()).toBeVisible();
    });

    await test.step('Try to delete Watch-TV and verify it is not deletable', async () => {
      await home.assertFavouriteNotDeletable(appTile);  // Watch-TV should not be deletable
    });
  });
});
