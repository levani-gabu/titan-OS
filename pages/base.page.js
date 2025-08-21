export class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }
  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }
  async waitVisible(locator) {
    await locator.waitFor({ state: 'visible' });
  }
  async waitHidden(locator) {
    await locator.waitFor({ state: 'hidden' });
  }
  async byRole(role, name) {
    return this.page.getByRole(role, { name, exact: false });
  }
  async byTestId(id) {
    return this.page.getByTestId(id);
  }
}
