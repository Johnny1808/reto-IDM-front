const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

Given('que el usuario navega a la página de inicio de sesión', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.navigate();
});

When('ingresa el usuario {string} y la contraseña {string}', async function (username, password) {
    await this.loginPage.login(username, password);
});

Then('debería ver un mensaje de error indicando que el usuario está bloqueado', async function () {
    const errorMsg = await this.loginPage.getErrorMessage();
    expect(errorMsg).to.include('Epic sadface: Sorry, this user has been locked out.');
});

Then('debería acceder a la página de inventario', async function () {
    this.inventoryPage = new InventoryPage(this.page);
    const title = await this.inventoryPage.getTitle();
    expect(title).to.equal('Products');
});

When('agrega el primer producto al carrito', async function () {
    await this.inventoryPage.addFirstProductToCart();
});

When('navega al carrito de compras', async function () {
    await this.inventoryPage.goToCart();
});

Then('debería ver el producto en el carrito', async function () {
    this.checkoutPage = new CheckoutPage(this.page);
    const itemName = await this.checkoutPage.getCartItemName();
    expect(itemName).to.not.be.empty;
});

When('procede al checkout con los datos {string}, {string}, {string}', async function (nombre, apellido, zip) {
    await this.checkoutPage.startCheckout();
    await this.checkoutPage.fillCheckoutInfo(nombre, apellido, zip);
});

When('finaliza la orden', async function () {
    await this.checkoutPage.finishOrder();
});

Then('debería ver el mensaje de confirmación {string}', async function (mensaje) {
    const confirmation = await this.checkoutPage.getConfirmationMessage();
    expect(confirmation).to.equal(mensaje);
});