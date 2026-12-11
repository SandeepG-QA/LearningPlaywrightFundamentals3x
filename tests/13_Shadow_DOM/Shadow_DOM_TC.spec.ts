import { test, expect, Locator } from '@playwright/test';

test.describe('Shadow DOM handling', () => {
   const URL = 'https://app.thetestingacademy.com/playwright/widgets/shadow-dom';

   test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    });
    test('locate shadow dom and assert visible', async ({ page }) => {
        const card = page.getByTestId('card-account-card');
        await card.locator('input[name="email"]').fill('student@thetestingacademy.com');
        await card.locator('input[name="password"]').fill('pw');
        await card.getByTestId('card-account-submit').click();
        await expect(page.getByTestId('card-account-status'))
           .toContainText('student@thetestingacademy.com');

        const cart = page.getByTestId('counter-cart');
        await cart.getByRole('button', { name: 'Increment' }).click();
        await cart.getByRole('button', { name: 'Increment' }).click();
        await expect(cart.getByTestId('counter-value')).toHaveText('5');

        await page.getByTestId('nested-host');
        await page.getByTestId('card-inside-email').fill('SG@thetestingacademy.com');
        await page.getByTestId('card-inside-password').fill('pw');
        await page.getByTestId('card-inside-submit').click();
        
        await page.pause();

    });
});