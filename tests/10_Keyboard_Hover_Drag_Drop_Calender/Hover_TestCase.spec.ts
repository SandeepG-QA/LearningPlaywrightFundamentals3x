import { test, expect } from "@playwright/test";
test("Verify the Hovering functionality", async ({ page }) => {
    // navigate to url
    await page.goto("https://www.spicejet.com/"); 
    await page.getByText("Add-ons", {exact: true}).hover();
    await page.getByText('FlyEarly',{exact:true}).click();
    await page.pause();
});