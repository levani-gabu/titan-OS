import { BasePage } from './base.page.js';
import { arrow, ok, longPressOkOn, moveFocusTo } from '../utils/remote.js';

export class SearchPage extends BasePage {
  searchTab() {
    return this.byRole('link', /search/i);
  }
  category(name) {
    return this.page.locator(`//p[normalize-space()='${name}']`);
  }
  categoryList() {
    return this.page.locator('[data-section="search-categories"], [aria-label*="Categories"]');
  }
  resultsGrid(name) {
    return this.page.locator(`//div[@id='search-input']//input[@value="${name}"]`);
  }

  async open() {
    await this.goto('/search');
    await this.waitVisible(this.categoryList());
  }

  async openCategory(name) {
    const cat = this.category(name);
    await this.waitVisible(cat);
    await arrow(this.page, 'Down', 1); // navigate to the category
    await ok(this.page);        // confirm
    await this.waitVisible(this.resultsGrid(name));
  }
}
