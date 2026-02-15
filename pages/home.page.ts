import { Page, Locator } from '@playwright/test';

export class HomePage {

    readonly page: Page;
    readonly demoButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.demoButton =
            page.locator('#main-header-standard-demo-cta');
    }

    async openDemo() {
        await this.demoButton.click();
    }
}