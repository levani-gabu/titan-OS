/**
 * Remote-control style navigation helpers.
 * Uses Arrow keys, Enter (OK), Backspace (Back), and long-press OK on elements.
 */

export async function arrow(page, dir, times = 1, delay = 200) {
  const key = `Arrow${dir[0].toUpperCase()}${dir.slice(1).toLowerCase()}`; // Up/Down/Left/Right
  for (let i = 0; i < times; i++) {
    await page.waitForTimeout(delay);
    await page.keyboard.press(key);
    await page.waitForTimeout(delay);
  }
}

export async function ok(page) {
  await page.keyboard.press('Enter');
}

export async function back(page) {
  // Many TV UIs map Back to Backspace or Escape.
  await page.keyboard.press('Backspace').catch(() => {});
  await page.keyboard.press('Escape').catch(() => {});
}

/**
 * Long-press 
 */
export async function longPressOkOn(page, durationMs = 2222) {
    // Fallback: focus element and hold Enter
    await page.keyboard.down('Enter');
    await page.waitForTimeout(durationMs);  // hold duration
    await page.keyboard.up('Enter');
}

/**
 * Move focus to a tile by pressing arrows until it matches a locator.
 * Guarded by a maxSteps to avoid infinite loops.
 */
export async function moveFocusTo(page, targetLocator, { maxSteps = 150 } = {}) {
  for (let i = 0; i < maxSteps; i++) {
    if (await targetLocator.isVisible()) {
        return; // Found the target
    }
    // Heuristic: try Right then Down in a grid
    await arrow(page, 'Right', 1);
    if (i % 20 === 19) await arrow(page, 'Down', 1);
  }
  throw new Error('Could not move focus to target within maxSteps');
}
