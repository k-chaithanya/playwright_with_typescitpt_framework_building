import {Page} from '@playwright/test'

export async function go_to(page : Page,url : string){

    const baseUrl = url;

    await page.goto(baseUrl);
}