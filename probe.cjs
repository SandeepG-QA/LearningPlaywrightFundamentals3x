const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://app.thetestingacademy.com/playwright/frames/', { waitUntil: 'domcontentloaded' });

  const frame = page.frameLocator('#frame-one');
  await frame.locator('#RESULT_TextField-1').fill('Indica Vista');
  await frame.locator('#RESULT_TextField-2').fill('Aman Gupta');
  await frame.locator('#RESULT_TextField-3').fill('2009');

  const radioInfo = await frame.locator('#RESULT_RadioButton-1').evaluate((el) => ({
    tag: el.tagName,
    type: el.getAttribute('type'),
    id: el.id,
  }));
  console.log('RadioButton-1 element:', JSON.stringify(radioInfo));

  await frame.locator('#RESULT_RadioButton-1').selectOption('sedan');
  await frame.locator('#RESULT_TextField-4').fill('2010');
  await frame.locator('#RESULT_TextArea-1').fill('Amazing car for amazing people');
  await frame.getByText('Submit registration', { exact: true }).click();
  await page.waitForTimeout(800);

  const html = await frame.locator('#vehicle-output').evaluate((el) => el.outerHTML);
  console.log('vehicle-output HTML:', html);
  const text = await frame.locator('#vehicle-output').innerText();
  console.log('vehicle-output text:', JSON.stringify(text));

  await browser.close();
})();
