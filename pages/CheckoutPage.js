class CheckoutPage {
    constructor(page) {
        this.page = page;
        // Selectores
        this.cartItem = page.locator('.inventory_item_name');
        this.checkoutBtn = page.locator('[data-test="checkout"]');
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.zipCodeInput = page.locator('[data-test="postalCode"]');
        this.continueBtn = page.locator('[data-test="continue"]');
        this.finishBtn = page.locator('[data-test="finish"]');
        this.completeHeader = page.locator('[data-test="complete-header"]');
    }

    async getCartItemName() {
        return await this.cartItem.first().textContent();
    }

    async startCheckout() {
        await this.checkoutBtn.click();
    }

    async fillCheckoutInfo(firstName, lastName, zipCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.zipCodeInput.fill(zipCode);
        await this.continueBtn.click();
    }

    async finishOrder() {
        await this.finishBtn.click();
    }

    async getConfirmationMessage() {
        return await this.completeHeader.textContent();
    }
}
module.exports = { CheckoutPage };