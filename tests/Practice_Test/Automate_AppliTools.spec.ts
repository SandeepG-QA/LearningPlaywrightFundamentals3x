import { test, expect } from '@playwright/test';

test('Automate AppliTool  Test case', async ({ page }) => {
    await page.goto('https://demo.applitools.com/');
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Enter your password' }).fill('Password@123');
    await page.locator('#log-in').click();
    await expect(page).toHaveURL('https://demo.applitools.com/app.html');

    const amountcell = page.locator('table tbody tr td:last-child');
    await expect(amountcell.first()).toBeVisible();

    const amounts = await amountcell.allTextContents();

    let total = 0;
    for (const amount of amounts) {
        const numericstr = amount.replace(/[^0-9.-]/g, '');
        const value = parseFloat(numericstr) || 0;
        total += value;
    }
    console.log("Total amount:", total);
    expect(total).toBeCloseTo(1996.22, 2);
    await page.pause();
});