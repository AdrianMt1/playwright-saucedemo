const { test, expect } = require('../fixtures/pageFixtures');
const { users } = require('../test-data/users');
const { errorMessages } = require('../test-data/messages');

test.describe('Login', () => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.open();
    })

    test('login cu user valid', { tag:'@smoke' },  async ({ loginPage, page }) => {

        await loginPage.login(users.standard.username, users.standard.password);

        await expect(page).toHaveURL(/inventory\.html/);
    });

    test('login cu user blocat', async ({ loginPage }) => {

        await loginPage.login(users.lockedOut.username, users.lockedOut.password);

        await expect(loginPage.errorMessage).toHaveText(errorMessages.lockedOutUser);
    });

    test('login cu parola gresita', async ({ loginPage }) => {

        await loginPage.login(users.standard.username, users.wrongPassword.password);

        await expect(loginPage.errorMessage).toHaveText(errorMessages.userOrPasswordDoesnotMatch);
    });

});
