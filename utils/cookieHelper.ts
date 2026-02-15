import { Page, Locator } from '@playwright/test';

export async function acceptCookies(page: Page) {
    const acceptCookiesButton = page.locator('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll');
    await acceptCookiesButton.click();
}

