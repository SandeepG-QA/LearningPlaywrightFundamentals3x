import { test, expect } from '@playwright/test';

const URL = 'https://selectorshub.com/xpath-practice-page/';

test.describe('selector hub page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(URL);
    });
    test('shadow dom handling', async ({ page }) => {
        await page.getByTitle('user name field').fill('John Doe');
        await page.getByPlaceholder('Enter pizza name').fill('Pepperoni');
        // closed shadow dom
        await page.keyboard.press('Tab');
        await page.keyboard.type('1234567890');
        //password
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.type('password123');

        await page.pause();
    });
});
