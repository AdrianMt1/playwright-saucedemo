class CartPage {
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
    }

    async pressCheckout() {
        await this.checkoutButton.click();
    }

    async removeProduct(productName) {

        const product = this.cartItems.filter({hasText: productName});
        await product.locator('button').click();
    }

}

module.exports = { CartPage };