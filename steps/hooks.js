const { BeforeAll, AfterAll, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

let browser;

// Se ejecuta una sola vez antes de todas las pruebas
BeforeAll(async function () {
    // headless: false permite ver cómo se abre el navegador y hace los clics.
    // Cuando quieras que corra oculto (más rápido), cámbialo a true.
    browser = await chromium.launch({ headless: false });
});

// Se ejecuta una sola vez al terminar todas las pruebas
AfterAll(async function () {
    await browser.close();
});

// Se ejecuta antes de CADA escenario
Before(async function () {
    this.context = await browser.newContext();
    this.page = await this.context.newPage();
});

// Se ejecuta después de CADA escenario
After(async function () {
    await this.page.close();
    await this.context.close();
});