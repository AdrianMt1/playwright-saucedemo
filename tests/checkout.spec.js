const { test, expect } = require('../fixtures/pageFixtures');
const {users} = require('../test-data/users');
const {messages, errorMessages} = require('../test-data/messages');
const {products} = require('../test-data/products');

test.describe('Verificare checkout page', () => {

    test.beforeEach(async ({ inventoryPage, cartPage }) => {
      
        await inventoryPage.goToProductList();
    
        await inventoryPage.addToCart(products.sauceLabBackpack.name);
        await inventoryPage.addToCart(products.sauceLabsBikeLight.name);

        await expect(inventoryPage.cartBadge).toHaveText('2');

        await inventoryPage.goToCart();
        await cartPage.pressCheckout();

    });

    test('Plasare comanda cu produse', {tag: ['@e2e','@smoke']}, async ({ page, checkoutPage }) => {


        await checkoutPage.fillinCheckoutFields("Andrei", "Dan", "200667");
        await expect(page).toHaveURL(/checkout-step-two\.html/);

        await checkoutPage.pressFinishButton();
        await expect(checkoutPage.completeHeader).toHaveText(messages.orderFinished);
    });

    test('Plasare comanda fara nume', async ({ checkoutPage }) => {
        await checkoutPage.fillinCheckoutFields("Andrei", "", "222222");
        await expect(checkoutPage.errorMessage).toHaveText(errorMessages.LastNameIsRequired);
    });

});

