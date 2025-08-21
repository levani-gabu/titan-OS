import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search.page.js';

test.describe('Search → Open category', () => {
  test('can open a category from the search page', async ({ page }) => {
    const search = new SearchPage(page);
    const categoryTitle = 'Action'; 

    await test.step('Open Search', async () => {
      await search.open();
    });

    await test.step('Open a category and verify results', async () => {
      await search.openCategory(categoryTitle);
      await expect(search.resultsGrid(categoryTitle)).toBeVisible();
    });
  });
});
