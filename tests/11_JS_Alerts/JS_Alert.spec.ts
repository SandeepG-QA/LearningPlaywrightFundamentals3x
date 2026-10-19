import { test, expect, Locator } from "@playwright/test";

// it is used to grouped the test case as shown below. used to perform test parllel and 
// sequentially.

test.describe('JavaScript Alerts', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    })
    // test case 1
    test('JS Alert Accept 1', async ({ page }) => {
        page.once('dialog', async dialog => {
            console.log('Alert Type', dialog.type());
            console.log('Message Type:', dialog.message());
            expect(dialog.message()).toBe('I am a JS Alert');
            await dialog.accept();
        })
        await page.getByRole('button', { name: 'Click for JS Alert' }).click();
        await page.pause();
    });

    // test case 2
    test('JS Alert Accept 2', async ({ page }) => {
        page.once('dialog', async dialog => {
            console.log('Alert Type', dialog.type());
            expect(dialog.type()).toBe('confirm');
            console.log('Message Type:', dialog.message());
            expect(dialog.message()).toBe('I am a JS Confirm');
            await dialog.accept();
        })
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        await expect(page.locator('#result')).toHaveText('You clicked: Ok');
        await page.pause();
    });
    // test case 3
    test('JS Alert Accept 3', async ({ page }) => {
        const inputText = ' I am learning on PlayWright';
        page.once('dialog', async dialog => {
            expect(dialog.type()).toBe('prompt');
            expect(dialog.defaultValue()).toBe('');
            await dialog.accept(inputText);
            console.log(`Output:${inputText}`);
        })
        await page.locator('button', { hasText: 'Click for JS Prompt' }).click();
        await expect(page.locator('#result')).toHaveText(`You entered:${inputText}`);
        
        await page.pause();
    });

});
