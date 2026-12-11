import { test, expect } from '@playwright/test';
import path from 'path';

const URL = 'https://app.thetestingacademy.com/student/my-process';

test.use({
    storageState: './tta-user-session.json',
    screenshot: 'only-on-failure',
});

test('Automate profile pic update on TTA', async ({ page }) => {

    await page.goto(URL);    await page.getByText('Settings').scrollIntoViewIfNeeded();
    await page.getByText('Settings').click();

    await expect(page).toHaveURL(
        'https://app.thetestingacademy.com/student/settings');

    const filePath = path.resolve(__dirname, 'profile_pic.jpeg');
  await page.locator('input[type="file"]').setInputFiles(filePath);

// Wait for the profile picture to update
const profilePic = page.locator('main img');

await expect(profilePic).toHaveAttribute('src', /^data:image\//);

await page.pause();

});
