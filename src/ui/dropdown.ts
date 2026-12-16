import {Page,Locator,expect} from  "@playwright/test"


export class drop_down{

    readonly country : Locator;
    readonly languages : Locator;
    readonly shirtsize : Locator;

    constructor(page :Page){
        this.country =page.getByLabel('Country')
        this.languages =page.getByLabel('Languages')
        this.shirtsize =page.getByLabel('Shirt size')
    }


    async select_drop_down(){
           
        const countryx = this.country
        // const count = await countryx.count()
        //console.log(count)
        await countryx.selectOption({ label: 'Germany' });
        await expect(countryx).toHaveValue('Germany')

        const languagesx = this.languages
        await languagesx.selectOption({label : 'Polish'})
        await expect(languagesx).toHaveValue('Polish')
        
        await this.shirtsize.click()
        await this.shirtsize.getByRole('option',{name :'Large'}).click()
    
        

    }
}