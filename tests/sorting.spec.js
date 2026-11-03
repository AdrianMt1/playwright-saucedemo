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

// Sortează după opțiunea dată și verifică ordinea afișată
async function sortAndCheck(inventoryPage, option) {
    await inventoryPage.sortBy(option.value);

    const actual = option.field === 'name'
        ? await inventoryPage.getProductNames()
        : await inventoryPage.getProductPrices();

    expect(actual).toEqual(getExpectedOrder(actual, option));
}

test.describe('Sorting', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    const validUsers = Object.values(users).filter(u => u.canLogin);

    for (const user of validUsers) {
        test.describe(user.username, () => {
            test.beforeEach(async ({ loginPage, page }) => {
                test.slow(user.isSlow);
                await loginPage.open();
                await loginPage.login(user.username, user.password);
                await expect(page).toHaveURL(/inventory\.html/);
            });

            for (const option of sortOptions) {
                test(option.name, async ({ inventoryPage }) => {
                    const sortWorks = option.field === 'name' ? user.nameSortWorks : user.priceSortWorks;
                    test.fail(!sortWorks, 'sortarea nu functioneaza pentru acest user');

                    const opposite = sortOptions.find(o => o.field === option.field && o.order !== option.order);
                    await sortAndCheck(inventoryPage, opposite);

                    await sortAndCheck(inventoryPage, option);
                });
            }
        });
    }
});
