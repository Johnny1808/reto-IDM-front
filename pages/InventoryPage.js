class InventoryPage {
    constructor(page) {
        this.page = page;
        // Selectores
        this.title = page.locator('.title');
        this.firstAddToCartBtn = page.locator('.inventory_item button').first();
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async getTitle() {
        return await this.title.textContent();
    }

    async addFirstProductToCart() {
        await this.firstAddToCartBtn.click();
    }

    async goToCart() {
        await this.cartIcon.click();
    }
}
module.exports = { InventoryPage };