import { BasePage } from './base.page.js';

export class ChannelsPage extends BasePage {
  navLink() {
    return this.byRole('link', /channels|live tv|tv guide/i);
  }
  pageRoot() {
    return this.page.locator('[data-page="channels"], [aria-label*="Channels"]');
  }
  channelGrid() {
    return this.page.locator('[data-grid="channels"], [role="grid"], [aria-label*="Channel List"]');
  }

  async open() {
    await this.goto('/channels'); // adjust if different
    await this.waitVisible(this.pageRoot().or(this.channelGrid()));
  }
}
