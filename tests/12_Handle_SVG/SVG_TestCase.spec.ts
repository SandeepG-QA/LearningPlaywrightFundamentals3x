import { test, expect, Locator } from '@playwright/test';

test.describe('SVG Test Cases', () => {
    const URL = 'https://www.flipkart.com/search';
    test.beforeEach(async ({ page }) => {
        console.log('Before each test case')
        await page.goto(URL);
    });


    test('Verify the SVG elements', async ({ page }) => {

        await page.locator('input[name="q"]').fill('macmini');
        const svgElements: Locator = page.locator('svg');
        await svgElements.first().click();


        const titleResults = page.locator(
            "//div[contains(@data-id,'CPU') or contains(@data-id,'ACC') or contains(@data-id,'COM') or contains(@data-id,'MP')]/div/a[2]"
        );

        await expect(titleResults.first()).toBeVisible();

        const count: number = await titleResults.count();
        expect(count).toBeGreaterThan(0);
        for (let i = 0; i < count; i++) {
            const title: string | null = await titleResults.nth(i).textContent();
            console.log(title);
        }

    });
});