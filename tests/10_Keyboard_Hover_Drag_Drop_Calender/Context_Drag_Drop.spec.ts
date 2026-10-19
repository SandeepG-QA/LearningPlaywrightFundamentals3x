import { test, expect, Locator } from "@playwright/test";

test("Verify the content in right click menu", async ({ page }) => {
    // Navigate to URL
    await page.goto('https://app.thetestingacademy.com/playwright/widgets/context-menu');

    await page.locator('span.context-menu-one').first().click({ button: 'right' });

    const allOption: string[] = await page.locator('ul.context-menu-list span').allInnerTexts();
    console.log(allOption);

    await page.getByText('Copy', { exact: true }).first().click();
    await page.pause();

});