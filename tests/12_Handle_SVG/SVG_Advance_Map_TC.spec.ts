import { test, expect, Locator } from '@playwright/test';
const SimpleMaps = 'https://simplemaps.com/svg/country/in';
test.describe('SVG handling', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(SimpleMaps);
    });

    test('locate SVG root and assert visible', async ({ page }) => {
        const states = await page.
            locator("//div[@id='admin1_map_holder']//*[name()='svg']//*[name()='path' and contains(@class,'sm_state')]").all();
        for (const state of states) {
            const ClassState = await state.getAttribute("class");
            console.log(ClassState);
            if (ClassState?.includes("INUP")) {
                state.click();

            }
        }
        await page.pause();
    });
});