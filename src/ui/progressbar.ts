import {Page,expect,Locator} from '@playwright/test'

export class progress_bar{

    readonly page : Page;
    readonly startprogress : Locator;
    readonly  stop: Locator;
    readonly  progress_report: Locator;


    constructor(page : Page){
        this.page = page;
        this.startprogress = page.getByRole('button',{name : 'Start progress'})
        this.stop = page.getByRole('button',{name : 'Stop'})
        this.progress_report = page.getByTestId('progress-value')


    }

    async progress_check(){

        await expect(this.progress_report).toHaveText('0%')
        await this.startprogress.click({timeout : 400,})
        await this.stop.click()
        await expect(this.progress_report).toHaveText('10%')
        

    }
}