import { test, expect } from '@playwright/test';
import { ChannelsPage } from '../pages/channels.page.js';

test.describe('Channels page availability', () => {
  test('Channels page is accessible and usable', async ({ page }) => {
    const channels = new ChannelsPage(page);

    await test.step('Open Channels page', async () => {
      await channels.open();
    });

    await test.step('Verify channel grid/list is present', async () => {
      await expect(channels.channelGrid()).toBeVisible();
    });
  });
});
