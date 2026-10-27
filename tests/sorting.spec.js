const { test, expect } = require('../fixtures/pageFixtures');
const { sortOptions } = require('../test-data/sortOptions');
const { users } = require('../test-data/users');

function getExpectedOrder(list, option) {
    if (option.field === 'name' && option.order === 'asc') {
        return [...list].sort();
    }
    if (option.field === 'name' && option.order === 'desc') {
        return [...list].sort().reverse();
    }
    if (option.field === 'price' && option.order === 'asc') {
        return [...list].sort((a, b) => a - b);
    }
    return [...list].sort((a, b) => b - a);
}

test.describe('Sorting', () => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test.beforeEach(async ({ loginPage, page }) => {
        await loginPage.open();
        await loginPage.login(users.standard.username, users.standard.password);
        await expect(page).toHaveURL(/inventory\.html/);
    });

    for (const option of sortOptions) {
        test(option.name, async ({ inventoryPage }) => {
            await inventoryPage.sortBy(option.value);

            const actual = option.field === 'name'
                ? await inventoryPage.getProductNames()
                : await inventoryPage.getProductPrices();

            expect(actual).toEqual(getExpectedOrder(actual, option));
        });
    }
});
