/**
 * Remote-control style navigation helpers.
 * Uses Arrow keys, Enter (OK), Backspace (Back), and long-press OK on elements.
 */

export async function arrow(page, dir = 'Right', times = 1, delay = 80) {
  const key = `Arrow${dir[0].toUpperCase()}${dir.slice(1).toLowerCase()}`; // Up/Down/Left/Right
  for (let i = 0; i < times; i++) {
    await page.keyboard.press(key);
    if (delay) await page.waitForTimeout(delay);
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
 * Long-press "OK" on a particular element (context menu / options).
 * This simulates pointer down/up around a duration, which is reliable across UIs.
 */
export async function longPressOkOn(page, locator, durationMs = 1200) {
  const box = await locator.boundingBox();
  if (!box) {
    // Fallback: focus element and hold Enter
    await locator.focus();
    await page.keyboard.down('Enter');
    await page.waitForTimeout(durationMs);
    await page.keyboard.up('Enter');
    return;
  }
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down({ button: 'left' });
  await page.waitForTimeout(durationMs);
  await page.mouse.up({ button: 'left' });
}

/**
 * Move focus to a tile by pressing arrows until it matches a locator.
 * Guarded by a maxSteps to avoid infinite loops.
 */
export async function moveFocusTo(page, targetLocator, { maxSteps = 40 } = {}) {
  for (let i = 0; i < maxSteps; i++) {
    const handle = await targetLocator.elementHandle();
    if (handle) {
      const isFocused = await page.evaluate((el) => document.activeElement === el, handle);
      if (isFocused) return;
    }
    // Heuristic: try Right then Down in a grid
    await arrow(page, 'Right', 1);
    if (i % 8 === 7) await arrow(page, 'Down', 1);
  }
  throw new Error('Could not move focus to target within maxSteps');
}
