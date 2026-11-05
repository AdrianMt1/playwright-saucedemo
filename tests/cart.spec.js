const { test, expect } = require('../fixtures/pageFixtures');
const { users } = require('../test-data/users');
const { products } = require('../test-data/products');


test.describe('Cart - all users', () => {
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

            for (const product of Object.values(products)) {
                const addWorks = !user.addToCartBroken.includes(product.name);

                test("Add " + product.name, async ({ inventoryPage }) => {
                    test.fail(!addWorks, 'add to cart nu functioneaza pentru acest produs');

                    await inventoryPage.addToCart(product.name);

                    await expect(inventoryPage.cartBadge).toHaveText('1');
                });

                test("Remove " + product.name, async ({ inventoryPage }) => {
                    test.skip(!addWorks, 'produsul nu poate fi adaugat, deci nu poate fi scos');
                    test.fail(!user.removeWorks, 'remove nu functioneaza pentru acest user');

                    await inventoryPage.addToCart(product.name);
                    await expect(inventoryPage.cartBadge).toHaveText('1');

                    await inventoryPage.removeFromCart(product.name);

                    await expect(inventoryPage.cartBadge).toBeHidden();
                });
            }
        });
    }
});

test.describe('Verificare cos', () => {

    test.beforeEach(async ({ inventoryPage }) => {
        await inventoryPage.goToProductList();
    });

    test('Adaugarea a 2 produse in cos', async ({ inventoryPage }) => {
        await inventoryPage.addToCart(products.sauceLabBackpack.name);
        await inventoryPage.addToCart(products.sauceLabsBikeLight.name);

        await expect(inventoryPage.cartBadge).toHaveText('2');
    });

    test('Accesare cos de cumparaturi', async ({ page, cartPage, inventoryPage }) => {
        await inventoryPage.addToCart(products.sauceLabBackpack.name);
        await inventoryPage.addToCart(products.sauceLabsBikeLight.name);
        await inventoryPage.goToCart();

        await expect(page).toHaveURL(/cart\.html/);
        await expect(cartPage.cartItems).toHaveCount(2);
    });

    test('Remove product', async ({ cartPage, inventoryPage }) => {
        await inventoryPage.addToCart(products.sauceLabBackpack.name);
        await inventoryPage.addToCart(products.sauceLabsBikeLight.name);
        await inventoryPage.goToCart();

        await cartPage.removeProduct(products.sauceLabBackpack.name);

        await expect(cartPage.cartItems).toHaveCount(1);
    });

});
