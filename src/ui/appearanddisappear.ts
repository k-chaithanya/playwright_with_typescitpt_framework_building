import {Page,Locator,expect} from 'playwright/test'

export class appear_disappear{

    readonly page: Page;
    readonly showelement: Locator;
    readonly loadslowly: Locator;
    readonly loadspinner: Locator;
    readonly removeelementtext: Locator;
    readonly removeelementbutton: Locator;
    readonly hiddenlementtext: Locator;
    readonly hiddenelementbutton: Locator;
    readonly resetboth : Locator;

    constructor(page : Page){
        this.page = page;
        this.showelement = page.getByRole('button',{name : 'Show element'})
        this.loadslowly = page.getByRole('button',{name : 'Load slowly'})

        this.loadspinner =page.getByRole('button',{name : 'Start loading'})

        this.removeelementtext = page.getByTestId('disappearing-element')
        this.removeelementbutton = page.getByRole('button',{name : 'Remove element'})
        this.hiddenlementtext = page.getByTestId('hidden-element')
        this.hiddenelementbutton =page.getByRole('button',{name : 'Hide element'})
        this.resetboth = page.getByRole('button',{name : 'Reset both'})
    }


    async check_function(){
        await this.showelement.click()
        await expect(this.page.getByTestId('delayed-element')).toBeVisible();

        await this.loadslowly.click()
        await expect(this.page.getByTestId('slow-element')).toBeVisible({timeout : 10000,})
        //it will wait for some time till the element is visible

        await this.loadspinner.click()
        await expect(this.page.getByTestId('loading-result')).toBeVisible({timeout : 10000,})

        await expect(this.removeelementtext).toHaveText('This element will disappear.')
        await this.removeelementbutton.click()
        await expect(this.removeelementtext).not.toBeVisible()

        await expect(this.hiddenlementtext).toHaveText('This element will be hidden.')
        await this.hiddenelementbutton.click()
        await expect(this.hiddenlementtext).not.toBeVisible()
        await this.resetboth.click()







    }
}

