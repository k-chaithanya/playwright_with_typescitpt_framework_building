import {test,Page,Locator,expect} from "@playwright/test"


export class accessablity_tree{

    readonly page : Page;
    readonly desk_lamp_quantity : Locator;
    readonly giftwrap : Locator;
    readonly desk_lamp_result : Locator;
    readonly flakytests : Locator;    
    readonly namesyoucantsee_result : Locator;
    readonly contactphone : Locator;
    readonly contactemail : Locator;
    readonly savecontact : Locator;
    readonly  discountcode: Locator;
    readonly  apply: Locator;
    readonly  no_email: Locator;
    readonly  no_sms: Locator;
    readonly  no_push: Locator;
    readonly  no_slack: Locator;
    readonly  no_webhook: Locator;


    constructor(page :Page){
        this.page = page;
        this.desk_lamp_quantity =page.locator('#_r_0_-quantity')
        this.giftwrap =page.getByRole('switch', { name: 'Gift wrap' })
        this.desk_lamp_result = page.locator("#result")

        this.flakytests = page.getByRole('button',{name : 'Read more'}) 
        //it will give the count of three there 3 in the webpage(Read more)
        this.namesyoucantsee_result = page.locator('#result')

        this.contactphone =page.locator('#a11y-contact tbody tr')
        this.contactemail = page.locator('#ally-contact thead th')
        this.savecontact = page.getByRole('button',{name : 'Save contact'})

        this.discountcode = page.getByPlaceholder('Discount code')
        this.apply = page.getByRole('button',{name : 'Apply'})

        this.no_email = page.getByRole('checkbox',{name : 'Email'})
        this.no_sms = page.getByRole('checkbox',{name : 'SMS'})
        this.no_push = page.getByRole('checkbox',{name : 'Push'})
        this.no_slack = page.getByRole('checkbox',{name : 'Slack'})
        this.no_webhook = page.getByRole('checkbox',{name : 'Webhook'})
    

    }

    async access_brief(){

        await this.desk_lamp_quantity.fill('25')

        await this.giftwrap.check()
        await expect(this.page.getByRole('status', { name: 'Order: 25 × Desk lamp · Gift wrap: off' }))

        await expect(this.flakytests).toHaveCount(3)
        await expect(this.page.getByRole('button', { name: 'Read more about Flaky tests, explained' }).click())
        await expect(this.page.getByRole('button', { name: 'Read more about Flaky tests, explained' }))
        
        const rows =this.contactphone
        const rowcount = await rows.count()
        console.log(rowcount)
        for(let i =0 ;i<rowcount ; i++){

            const column = rows.nth(i).locator('td')
            const columncount = await column.count()
            console.log(columncount)

            for(let j=0 ; j< columncount ;j++){
                const data = await column.nth(j).fill("uyfuyff")

            }

        }

        await this.savecontact.click()

        await this.discountcode.fill('20')
        await this.apply.click()

        await this.no_email.check()
        await this.no_sms.check()
        await this.no_push.uncheck()

        
    }


}

