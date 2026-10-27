const { test, expect } = require('../fixtures/pageFixtures');
const { users } = require('../test-data/users');
const { errorMessages } = require('../test-data/messages');

test.describe('Login', () => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.open();
    });

    test.describe('Positive scenarios', () => {
        const validUsers = Object.values(users).filter(u => u.canLogin);

        for (const user of validUsers) {
            test('login with valid user - ' + user.username, { tag: user.username === 'standard_user' ? '@smoke' : [] }, async ({ loginPage, page }) => {

                await loginPage.login(user.username, user.password);
                await expect(page).toHaveURL(/inventory\.html/);
            });
        }
    });

    test.describe('Negative scenarios', () => {

        test('login with blocked user', async ({ loginPage }) => {

            await loginPage.login(users.lockedOut.username, users.lockedOut.password);

            await expect(loginPage.errorMessage).toHaveText(errorMessages.lockedOutUser);
        });

        test('login using wrong password', async ({ loginPage }) => {

            await loginPage.login(users.wrongPassword.username, users.wrongPassword.password);

            await expect(loginPage.errorMessage).toHaveText(errorMessages.userOrPasswordDoesnotMatch);
        });
    });
});
