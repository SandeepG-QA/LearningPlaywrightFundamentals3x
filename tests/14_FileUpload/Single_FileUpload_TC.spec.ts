import {test, expect ,Locator} from '@playwright/test';
import path from 'path';
const URL = 'http://app.thetestingacademy.com/playwright/widgets/upload-download';

test.describe('File Upload handling', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(URL);
    });
    test('locate FileUpload and upload ', async ({ page }) => {
        // File upload 
        //path of the file - you should have.
        const filePath = path.resolve(__dirname, 'testdata.txt');
        //__dirname - gives the current directory path of the file
        //  where this code is written.
        console.log(filePath);
        await page.locator('#single-upload').setInputFiles(filePath);
        await page.pause();
    });
});

