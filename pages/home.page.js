import { BasePage } from './base.page.js';
import { arrow, ok, longPressOkOn } from '../utils/remote.js';

export class HomePage extends BasePage {
  // TODO: Replace with concrete selectors or data-testid values
  favouriteRow() {
    return this.page.locator('[data-section="favourites"], [aria-label*="Favourites"], [aria-label*="Favorite"]');
  }
  favouriteTiles() {
    return this.favouriteRow().locator('[role="button"], [tabindex]');
  }
  tileByName(name) {
    return this.page.getByRole('button', { name }).or(this.page.getByRole('link', { name }));
  }
  deleteOption() {
    return this.page.getByRole('menuitem', { name: /delete/i });
  }
  confirmDelete() {
    return this.page.getByRole('button', { name: /confirm|ok|yes|remove/i });
  }
  watchTvTile() {
    return this.tileByName(/watch[-\s]?tv/i);
  }

  async open() {
    await this.goto('/');
    await this.waitVisible(this.favouriteRow());
  }

  async deleteFavouriteByName(name) {
    const tile = this.tileByName(name);
    await this.waitVisible(tile);
    await longPressOkOn(this.page, tile);      // open context
    await this.deleteOption().click();         // choose Delete
    await this.confirmDelete().click();        // confirm
    await this.page.waitForTimeout(300);
  }

  async assertFavouriteNotDeletable(name) {
    const tile = this.tileByName(name);
    await this.waitVisible(tile);
    await longPressOkOn(this.page, tile);
    // If delete option is not present, the context menu will lack "Delete"
    const hasDelete = await this.deleteOption().isVisible().catch(() => false);
    if (hasDelete) throw new Error(`"${name}" should not be deletable, but delete option is visible`);
    // Dismiss context menu
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async addFavouriteFromContext(name) {
    const tile = this.tileByName(name);
    await this.waitVisible(tile);
    await longPressOkOn(this.page, tile);
    const add = this.page.getByRole('menuitem', { name: /add to fav|add to favourites|add to favorites/i });
    await add.click();
  }

  async isFavouritePresent(name) {
    return await this.tileByName(name).isVisible().catch(() => false);
  }

  async focusFavouritesRow() {
    await this.waitVisible(this.favouriteRow());
    // Heuristic: from top-left, move focus down/up to reach favourites
    await arrow(this.page, 'Down', 1);
  }
}
