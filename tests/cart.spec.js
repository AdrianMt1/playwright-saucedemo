const { test, expect } = require('../fixtures/pageFixtures');
const { users } = require('../test-data/users');
const { products } = require('../test-data/products');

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
