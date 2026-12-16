import {Page,Locator} from '@playwright/test'


export class radio_input{

    readonly chrome : Locator;
    readonly firefox: Locator;
    readonly safari: Locator;
    readonly ie: Locator;

    constructor(page : Page){

        this.chrome = page.getByText('Chrome')
        this.firefox = page.getByText('Firefox')
        this.safari = page.getByText('Safari')
        this.ie = page.getByText('Internet Explorer')
    }

    async select_radio(){
        await this.chrome.click()
        await this.firefox.click()
        await this.safari.click()
        await this.ie.isVisible()
    }

}