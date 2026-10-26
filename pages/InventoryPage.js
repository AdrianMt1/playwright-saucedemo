class InventoryPage {
    constructor(page) {
        this.page = page;
        this.title = page.locator('[data-test="title"]');
        this.inventoryItems = page.locator('[data-test=inventory-item]');
        this.productName = page.locator('[data-test="inventory-item-name"]');
        this.productPrice = page.locator('[data-test="inventory-item-price"]');
        this.cartBadge = page.locator('[data-test=shopping-cart-badge]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async goToProductList() {
        await this.page.goto('/inventory.html');
    }

    async addToCart(productName) {
        const product = this.inventoryItems.filter({ hasText: productName });
        await product.locator('button').click();
    }

    async goToCart() {
        await this.cartLink.click();

    }
}

module.exports = { InventoryPage };