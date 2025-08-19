import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search.page.js';

test.describe('Search → Open category', () => {
  test('can open a category from the search page', async ({ page }) => {
    const search = new SearchPage(page);

    await test.step('Open Search', async () => {
      await search.open();
    });

    await test.step('Open a category and verify results', async () => {
      // TODO: replace "Movies" with a real category name in the UI
      await search.openCategory('Movies');
      await expect(search.resultsGrid()).toBeVisible();
    });
  });
});
