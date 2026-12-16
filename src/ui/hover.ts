import {Page,Locator,expect} from '@playwright/test'

export class hover_around{

    readonly page : Page;
    readonly basicHover: Locator;
    readonly hoverMenu: Locator;
    readonly toolTip: Locator;

    constructor(page : Page){
        this.page = page;
        this.basicHover = page.locator('.hover-box')
        this.hoverMenu= page.locator('hover-menu-trigger')
        this.toolTip = page.locator('secondary')
    }


    async hover_on(){

        await this.basicHover.hover()
        await expect(this.page.getByText('Hover state: active')).toBeVisible();

        
        this.page.getByRole('button',{name : 'Move mouse here'}).hover();
        await this.page.getByRole('button',{name : 'Option 1'}).click();
        await expect(this.page.getByTestId('hover-menu-result')).toHaveText('Menu choice: Option 1')


        await this.page.getByRole('button',{name : 'Shipping info'}).hover()

        await expect(this.page.locator('.tooltip')).toHaveText('Free shipping on orders over 200 PLN')


    }
}
