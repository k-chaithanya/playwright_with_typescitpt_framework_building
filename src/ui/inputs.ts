import {Page,Locator} from 'playwright/test'


export class input_data{
    readonly username :Locator;
    readonly email :Locator;
    readonly password :Locator;
    readonly number :Locator;
    readonly date :Locator;
    readonly range :Locator;

    constructor(page : Page){

        this.username = page.getByTestId("username-input")
        this.email = page.locator('#email')
        this.password = page.locator('#password')
        this.number = page.locator('#number')
        this.date = page.locator('#date')
        this.range = page.locator('#range')

    }

    async send_data(){
        await this.username.fill('tester');
        await this.email.fill('tester@gmail.com')
        await this.password.fill('owjeijw')
        await this.number.fill('20');
        await this.date.fill('20/05/2002')
        await this.range.fill('75')

    }
}