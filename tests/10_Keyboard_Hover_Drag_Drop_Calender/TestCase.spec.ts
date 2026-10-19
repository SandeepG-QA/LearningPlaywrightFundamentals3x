import { test, expect } from "@playwright/test";
test("Verify the test case", async ({ page }) => {
    // navigate to url
    await page.goto("https://keycode.info");

    await page.keyboard.press("A");
    await page.screenshot({path :'A.png'});

    await page.keyboard.press('ArrowLeft');
    await page.screenshot({path :'ArrowLeft.png'});

    await page.keyboard.press('Shift+0');
    await page.screenshot({path :'Shift+0.png'});

    await page.pause();
});