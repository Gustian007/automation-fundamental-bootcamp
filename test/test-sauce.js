const { Builder, By, Select } = require('selenium-webdriver');
const assert = require('assert');

describe('SauceDemo Test', function () {

    let driver;

    this.timeout(30000);

    before(async function () {
        driver = await new Builder()
            .forBrowser('firefox')
            .build();
    });

    after(async function () {
        await driver.quit();
    });

    it('Sukses Login', async function () {

        await driver.get('https://www.saucedemo.com');

        await driver.findElement(By.id('user-name'))
            .sendKeys('standard_user');

        await driver.findElement(By.id('password'))
            .sendKeys('secret_sauce');

        await driver.findElement(By.id('login-button'))
            .click();

        const title = await driver.findElement(
            By.className('title')
        ).getText();

        assert.strictEqual(title, 'Products');
    });

    it('Urutkan Produk dari Z-A', async function () {

        await driver.get('https://www.saucedemo.com');

        await driver.findElement(By.id('user-name'))
            .sendKeys('standard_user');

        await driver.findElement(By.id('password'))
            .sendKeys('secret_sauce');

        await driver.findElement(By.id('login-button'))
            .click();

        const dropdownElement = await driver.findElement(
            By.className('product_sort_container')
        );

        const select = new Select(dropdownElement);
        await select.selectByValue('za');

    
        const Dropdown = await driver.findElement(
            By.className('product_sort_container')
        );
        const selectedValue = await Dropdown.getAttribute('value');

        assert.strictEqual(selectedValue, 'za');
    });
});