import { BasePage } from './base.page.js';
import { arrow, ok, longPressOkOn, moveFocusTo } from '../utils/remote.js';

export class HomePage extends BasePage {
  favouriteRow() {
    return this.page.locator('[data-section="favourites"], [aria-label*="Favourites"], [aria-label*="Favorite"]');
  }
  favouriteTiles() {
    return this.favouriteRow().locator('[role="button"], [tabindex]');
  }
  tileByName(name) {
    return this.page.locator(`//div[@aria-label="${name}"]`);
  }
  tileByNameSelected(name) {
    return this.page.locator(`//div[@aria-label="${name}" and @data-focused="focused"]`);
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
    const tileSelected = this.tileByNameSelected(name);
    const tile = this.tileByName(name);
    await this.waitVisible(tile);
    await moveFocusTo(this.page, tileSelected);
    await longPressOkOn(this.page);      // open context
    await arrow(this.page, 'Down', 1);       // choose Delete
    await ok(this.page);        // confirm
    await this.page.waitForTimeout(1500);
  }

  async assertFavouriteNotDeletable(name) {
    const tile = this.tileByName(name);
    await this.waitVisible(tile);
    await longPressOkOn(this.page);
    // If delete option is not present, the context menu will lack "Delete"
    const hasDelete = await this.deleteOption().isVisible().catch(() => false);
    if (hasDelete) throw new Error(`"${name}" should not be deletable, but delete option is visible`);
    // Dismiss context menu
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async isFavouritePresent(name) {
    return await this.tileByName(name).isVisible().catch(() => false);
  }
}
