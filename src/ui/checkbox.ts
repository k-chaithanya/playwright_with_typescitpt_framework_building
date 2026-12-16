import {Page,Locator} from 'playwright/test'

export class check_box{
    readonly checkbox1 : Locator;
    readonly checkbox2 : Locator;

    constructor(page : Page){
        this.checkbox1 = page.getByText('Subscribe to newsletter')
        this.checkbox2 = page.getByText('Accept terms and conditions')
    }

    async check_out(){
        await this.checkbox1.check()
        await this.checkbox1.isVisible()
        await this.checkbox1.isEnabled()
        await this.checkbox1.uncheck()
        
        await this.checkbox2.check()
        await this.checkbox2.isVisible()
        await this.checkbox2.isEnabled()
        await this.checkbox2.uncheck()

    }
}