import { Page } from '@playwright/test';

export class BasePage {
  protected static page: Page;
  protected static baseUrl = 'https://www.xe.com';

  static setPage(page: Page) {
    this.page = page;
  }

  static async goto(path: string = '') {
    await this.page.goto(`${this.baseUrl}${path}`, {
      waitUntil: 'networkidle',
    });
  }

  static async handleCookiesConsent() {
    try {
      const acceptButton = this.page.getByRole('button', { name: /accept/i }).first();
      await acceptButton.waitFor({ state: 'visible', timeout: 5000 });
      await acceptButton.click();
      await acceptButton.waitFor({ state: 'hidden', timeout: 3000 });
    } catch {
      // If there is no banner or timeout, just continue
    }
  }
}
