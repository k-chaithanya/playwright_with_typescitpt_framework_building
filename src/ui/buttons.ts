import {Page,Locator,expect} from '@playwright/test'
import {go_to} from '../../utilities/utils_common.ts'

export class button_interaction{

    readonly clickMe : Locator;
    readonly primaryAction : Locator;
    readonly disabledButton : Locator;
    readonly doubleClick : Locator;
    readonly rightClick : Locator;
    readonly result :Locator;

    constructor(page :Page){
        this.clickMe = page.locator('.secondary')
        this.primaryAction = page.getByRole('button',{'name' : 'Primary action'})
        this.disabledButton = page.getByText('Disabled button')
        this.doubleClick = page.getByRole('button',{'name' : 'Double click me'})
        this.rightClick =page.getByRole('button',{'name' : 'Right click me'})
        this.result = page.locator('.result')
    }

    async all_buttons(){
        await this.clickMe.click();
        await expect(this.result).toHaveText('Button clicked')

        await this.primaryAction.click()
        await expect(this.primaryAction).toHaveText('Primary action')
        
        await this.disabledButton.isVisible()
        //await expect(this.primaryAction).toHaveText('Primary button clicked')

        await this.doubleClick.dblclick()
        await expect(this.doubleClick).toHaveText('Double click me')

        await this.rightClick.click({button:'right'})
        await expect(this.primaryAction).toHaveText('Primary action')
        
    }

}