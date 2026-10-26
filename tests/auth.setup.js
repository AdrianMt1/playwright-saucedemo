const { test: setup, expect } = require('../fixtures/pageFixtures');
const { users } = require('../test-data/users');

setup('login o singura data', async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.login(users.standard.username, users.standard.password);
  await expect(page).toHaveURL(/inventory\.html/);

  await page.context().storageState({ path: '.auth/user.json' });
});