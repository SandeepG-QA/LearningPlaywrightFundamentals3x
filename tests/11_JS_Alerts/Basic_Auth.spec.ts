import{test,expect} from '@playwright/test'

test('Verify the basic auth', async({page})=>{
    await page.goto('the-internet.herokuapp.com/basic_auth');

    await page.pause();
})