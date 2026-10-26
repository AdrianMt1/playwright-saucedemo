const { test, expect } = require('../fixtures/pageFixtures');
const {users} = require('../test-data/users');
const {products} = require('../test-data/products');

test.describe('Inventory', () =>{
  
    test.beforeEach(async ({ inventoryPage }) =>{
        await inventoryPage.goToProductList();
    });

    test('Pagina afiseaza titlul Products', async ({ inventoryPage }) => {
        await expect(inventoryPage.title).toHaveText('Products');
    });

    test('Pagina afiseaza 6 produse', async ({ inventoryPage }) => {
       await expect(inventoryPage.inventoryItems).toHaveCount(6);
    });

    test('Adaugarea unui produs in cos actualizeaza badge-ul', async ({ inventoryPage }) => {
        await inventoryPage.addToCart(products.sauceLabBackpack.name);

        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('Adaugarea a 2 produse in cos', async ({ inventoryPage }) => {
        await inventoryPage.addToCart(products.sauceLabBackpack.name);
        await inventoryPage.addToCart(products.sauceLabsBikeLight.name); 

        await expect(inventoryPage.cartBadge).toHaveText('2');
    });
});