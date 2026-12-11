import {test, expect ,Locator} from '@playwright/test';
import path from 'path';
const URL = 'https://www.patternfly.org/components/file-upload/multiple-file-upload/';

test.describe('File Upload handling', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(URL);
    });
    test('Upload Multi File From Disk ', async ({ page }) => {
        // File upload 
        //path of the file - you should have.
    const filePath1 = path.join(__dirname, 'file1.jpg');
    const filePath2 = path.join(__dirname, 'file2.jpg');
    console.log(filePath1);
    console.log(filePath2);
        await page.locator("div.pf-v6-c-multiple-file-upload input")
        .setInputFiles([filePath1, filePath2]);
        const uploadArea = page.locator("div.pf-v6-c-multiple-file-upload");
        await expect(uploadArea).toContainText('file1.jpg');
        await expect(uploadArea).toContainText('file2.jpg');
        await page.pause();
    });
});