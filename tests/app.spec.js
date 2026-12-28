// The page works: it loads, it says what it is, and the one thing it does does what it says.
// Every project keeps a test like this and adds its own next to it.
const { test, expect } = require('@playwright/test');

test('the page loads and the counter counts', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Project name');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Project name');

  const count = page.locator('#count');
  const add = page.getByRole('button', { name: 'Add one' });

  await expect(count).toHaveText('0');
  await add.click();
  await add.click();
  await expect(count).toHaveText('2');
});
