import { test, expect } from '../fixtures/fixtures';

test.beforeEach(async ({
    loginPage
}) => {

    await loginPage.navigate();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );
});

test('Complete Checkout', async ({
    inventoryPage,
    cartPage,
    checkoutPage
}) => {

    await inventoryPage.addBackpackToCart();

    await inventoryPage.openCart();

    await cartPage.clickCheckout();

    await checkoutPage.enterCustomerDetails(
        'Varsha',
        'QA',
        '75001'
    );

    await checkoutPage.continueCheckout();

    await checkoutPage.finishOrder();

    await expect(
        checkoutPage.successMessage()
    ).toHaveText(
        'Thank you for your order!'
    );
});