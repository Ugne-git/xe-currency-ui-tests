import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CurrencyTablesPage extends BasePage {
  // Locators
  private static getCurrencyDropdown(): Locator {
    return this.page.locator('#currency [aria-describedby="currency-descriptiveText"]');
  }

  private static getCurrencyDropdownInput(): Locator {
    return this.page.locator('#currency input[role="combobox"]');
  }

  private static getCurrencyOption(currencyCode: string): Locator {
    return this.page.locator(`[role="option"]:has-text("${currencyCode}")`).first();
  }

  private static getDatePickerButton(): Locator {
    return this.page.locator('label[for="date"] + button[aria-haspopup="dialog"]');
  }

  private static getPreviousMonthButton(): Locator {
    return this.page.locator('[role="dialog"] button[aria-label="Go to the Previous Month"]');
  }

  private static getNextMonthButton(): Locator {
    return this.page.locator('[role="dialog"] button[aria-label="Go to the Next Month"]');
  }

  private static getCalendarMonthYear(): Locator {
    return this.page.locator('[role="dialog"] [aria-live="polite"]');
  }

  private static getConfirmButton(): Locator {
    return this.page.locator('button[type="submit"]:has-text("Confirm")');
  }

  private static getEURRow(): Locator {
    return this.page.locator('tr:has(th:has(a[href="/currency/eur-euro/"]))');
  }

  private static getFormHeading(): Locator {
    return this.page.locator('h3:has-text("Select currency & date")');
  }

  static getLiveCurrencyRatesHeading(): Locator {
    return this.page.locator('h2:has-text("Live Currency Rates")');
  }

  static getCentralBankRatesHeading(): Locator {
    return this.page.locator('h2:has-text("Central Bank Rates")');
  }

  // Methods
  static async open() {
    await this.goto('/currencytables/');
    await this.handleCookiesConsent();
  }

  static async selectCurrency(currencyCode: string) {
    const input = this.getCurrencyDropdownInput();
    await input.click({ force: true });
    
    await this.page.waitForSelector('[role="listbox"]', { state: 'visible', timeout: 5000 });
    
    await input.fill(currencyCode);
    
    await this.page.waitForTimeout(800);
    
    const option = this.getCurrencyOption(currencyCode);
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();
  }

  static async verifyCurrencySelected(currencyCode: string) {
    const dropdown = this.getCurrencyDropdown();
    await expect(dropdown).toContainText(currencyCode);
  }

  static async selectDate(date: string) {
    const dateButton = this.getDatePickerButton();
    await dateButton.click();

    await this.page.waitForTimeout(800);
 
    const [year, month, day] = date.split('-');
    
    const yearDropdown = this.page.locator('select[aria-label="Choose the Year"]');
    await yearDropdown.selectOption(year);
    
    const monthDropdown = this.page.locator('select[aria-label="Choose the Month"]');
    await monthDropdown.selectOption((parseInt(month) - 1).toString());
    
    await this.page.waitForTimeout(500);
    
    const dayCell = this.page.locator(`[role="gridcell"][data-day="${date}"]`);
    const dayButton = dayCell.locator('button:not([disabled])');
    await dayButton.click();
    
    await this.page.waitForTimeout(500);
  }

  static async clickConfirm() {
    const confirmButton = this.getConfirmButton();
    await confirmButton.click();
    await this.page.waitForTimeout(2000);
  }

  static async getEURRate(currencyCode: string): Promise<number> {
    const columnHeaderText = `${currencyCode} per unit`;
    const headerButton = this.page.locator(`th button:has-text("${columnHeaderText}")`);
    await headerButton.waitFor({ state: 'visible', timeout: 5000 });
    
    const eurRow = this.getEURRow();
    await eurRow.waitFor({ state: 'visible', timeout: 5000 });
    
    const cells = eurRow.locator('td');
    
    const rateCell = cells.nth(2);
    await expect(rateCell).toBeVisible();
    
    const rateText = await rateCell.textContent();
    return parseFloat(rateText!.trim());
  }

  static async verifyEURRate(currencyCode: string, expectedRate: number) {
    const actualRate = await this.getEURRate(currencyCode);
    expect(actualRate).toBe(expectedRate);
  }

  static async verifyCurrencyAndDateFormHeading() {
    await expect(this.getFormHeading()).toHaveText('Select currency & date');
  }

  static async verifyDefaultDateIsYesterday() {
    const dateButton = this.getDatePickerButton();
    
    const now = new Date();
    now.setDate(now.getDate() - 1);
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    
    await expect(dateButton).toContainText(formattedDate);
  }

  static async openDatePicker() {
    const dateButton = this.getDatePickerButton();
    await dateButton.click();
    
    // Wait for calendar dialog to be visible (not the cookie banner)
    const calendar = this.page.locator('[role="dialog"]').filter({ has: this.page.locator('select.rdp-months_dropdown') });
    await calendar.waitFor({ state: 'visible', timeout: 5000 });
    await this.page.waitForTimeout(800);
  }

  static async clickPreviousMonth() {
    const prevButton = this.getPreviousMonthButton();
    await prevButton.click();
    await this.page.waitForTimeout(500);
  }

  static async clickNextMonth() {
    const nextButton = this.getNextMonthButton();
    await nextButton.click();
    await this.page.waitForTimeout(500);
  }

  static async verifyPreviousMonthButtonEnabled() {
    await expect(this.getPreviousMonthButton()).toBeEnabled();
  }

  static async verifyNextMonthButtonEnabled() {
    await expect(this.getNextMonthButton()).toBeEnabled();
  }

  static async verifyNextMonthButtonDisabled() {
    await expect(this.getNextMonthButton()).toBeDisabled();
  }

  static async getCurrentMonthYear(): Promise<string> {
    const statusElement = this.getCalendarMonthYear();
    const text = await statusElement.textContent();
    return text!.trim();
  }
}
