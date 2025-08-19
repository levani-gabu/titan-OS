import { BasePage } from './base.page.js';
import { longPressOkOn } from '../utils/remote.js';

export class AppsPage extends BasePage {
  // TODO: Replace with real selector to navigate to "Apps" page from header/tab
  appsTab() {
    return this.byRole('link', /apps/i);
  }
  grid() {
    return this.page.locator('[data-grid="apps"], [aria-label*="Apps Grid"]');
  }
  appTile(name) {
    return this.page.getByRole('button', { name }).or(this.page.getByRole('link', { name }));
  }
  addToFavMenuItem() {
    return this.page.getByRole('menuitem', { name: /add to fav|add to favourites|add to favorites/i });
  }

  async open() {
    // Either navigate by URL fragment or click a tab
    await this.goto('/apps'); // fallback route; adjust if needed
    await this.waitVisible(this.grid());
  }

  async addAppToFavourites(name) {
    const tile = this.appTile(name);
    await this.waitVisible(tile);
    await longPressOkOn(this.page, tile);
    await this.addToFavMenuItem().click();
  }
}
