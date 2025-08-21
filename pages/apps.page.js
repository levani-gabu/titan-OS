import { BasePage } from './base.page.js';
import { ok, moveFocusTo, arrow } from '../utils/remote.js';

export class AppsPage extends BasePage {
  appsTab() {
    return this.byRole('link', /apps/i);
  }
  grid() {
    return this.page.locator('//div[@id="menu-item-6"][@aria-selected="true"]');
  }
  appTile(name) {
    return this.page.locator(`//div[@aria-label="${name}" and @data-focused="focused"]`);
  }
  addToFavMenuItem() {
    return this.page.locator(`//button[@id="app-fav-button" and @data-focused="true"]`);
  }
  addToFavMenuItemEnabled() {
    return this.page.locator(`//button[@id="app-fav-button" and @data-disabled="true"]`);
  }

  async open() {
    // Either navigate by URL fragment or click a tab
    await this.goto('/apps'); // fallback route; adjust if needed
    await this.waitVisible(this.grid());
  }

  async addAppToFavourites(name) {
    const tile = this.appTile(name);
    await arrow(this.page, 'down', 2);
    await moveFocusTo(this.page, tile);
    await ok(this.page);
    await this.waitVisible(this.addToFavMenuItem());
    await ok(this.page); // Click "Add to Favourites" action
    await this.waitVisible(this.addToFavMenuItemEnabled());
    await this.page.waitForTimeout(1500);
  }
}
