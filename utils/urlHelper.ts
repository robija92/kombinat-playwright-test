import { expect, Page } from '@playwright/test';

const base_url = 'https://www.jedox.com';

export async function goToHomePageJedox(page: Page) {
  await page.goto(base_url);
}

export async function expectUrlContains(page: Page, partialUrl: string) {
  await expect(page).toHaveURL(new RegExp(partialUrl));
}