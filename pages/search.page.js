import { BasePage } from './base.page.js';

export class SearchPage extends BasePage {
  searchTab() {
    return this.byRole('link', /search/i);
  }
  category(name) {
    return this.page.getByRole('button', { name }).or(this.page.getByRole('link', { name }));
  }
  categoryList() {
    return this.page.locator('[data-section="search-categories"], [aria-label*="Categories"]');
  }
  resultsGrid() {
    return this.page.locator('[data-grid="results"], [aria-label*="Results"]');
  }

  async open() {
    await this.goto('/search');
    await this.waitVisible(this.categoryList());
  }

  async openCategory(name) {
    const cat = this.category(name);
    await this.waitVisible(cat);
    await cat.click(); // equivalent to OK
    await this.waitVisible(this.resultsGrid());
  }
}
