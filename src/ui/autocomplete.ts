import {Page,Locator,expect} from '@playwright/test'

export class auto_complete{

    readonly page : Page;
    readonly country : Locator;
    readonly city : Locator;

    constructor(page :Page){

        this.page = page;
        this.country = page.locator('#country-search')
        this.city = page.locator('#city-search')
    }

    async auto_com(){

        await this.country.fill('sw')
        await expect(this.page.getByRole('option')).toHaveText(['Sweden','Switzerland'])
        await expect(this.country).toHaveAttribute('aria-expanded', 'true');
        //aria-expanded it will check the drop-down/menu is element expanded/open/element collapsed/closed

        await this.city.fill('del')
        await expect(this.page.getByRole('option')).toHaveText('New Delhi, India')
        await expect(this.country).toHaveAttribute('aria-expanded', 'false');



    }

}