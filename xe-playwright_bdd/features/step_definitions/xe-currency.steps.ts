import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CurrencyTablesPage } from '../../pages/CurrencyTablesPage';

let initialMonthYear: string;
let previousMonthYear: string;

// steps
When('I am on the XE currency tables page', async function () {
  await CurrencyTablesPage.open();
});

When('I select date {string}', async function (date: string) {
  await CurrencyTablesPage.selectDate(date);
});

When('I select currency {string}', async function (currencyCode: string) {
  await CurrencyTablesPage.selectCurrency(currencyCode);
});

When('I click the confirm button', async function () {
  await CurrencyTablesPage.clickConfirm();
});

When('I open the date picker', async function () {
  await CurrencyTablesPage.openDatePicker();
  initialMonthYear = await CurrencyTablesPage.getCurrentMonthYear();
});

When('I click the previous month button', async function () {
  await CurrencyTablesPage.clickPreviousMonth();
});

When('I click the next month button', async function () {
  await CurrencyTablesPage.clickNextMonth();
});

//verifications

Then('verify the {string} form heading is visible', async function (headingText: string) {
  await CurrencyTablesPage.verifyCurrencyAndDateFormHeading();
});

Then('verify the default currency is {string}', async function (expectedCurrency: string) {
  await CurrencyTablesPage.verifyCurrencySelected(expectedCurrency);
});

Then('verify the default date is yesterday', async function () {
  await CurrencyTablesPage.verifyDefaultDateIsYesterday();
});

Then('verify the {string} table heading is visible', async function (headingName: string) {
  if (headingName === 'Live Currency Rates') {
    await expect(CurrencyTablesPage.getLiveCurrencyRatesHeading()).toBeVisible();
  } else if (headingName === 'Central Bank Rates') {
    await expect(CurrencyTablesPage.getCentralBankRatesHeading()).toBeVisible();
  }
});

Then('verify the EUR exchange rate is {float} for currency {string}', async function (expectedRate: number, currencyCode: string) {
  await CurrencyTablesPage.verifyEURRate(currencyCode, expectedRate);
});

Then('verify the previous month button is enabled', async function () {
  await CurrencyTablesPage.verifyPreviousMonthButtonEnabled();
});

Then('verify the next month button is disabled', async function () {
  await CurrencyTablesPage.verifyNextMonthButtonDisabled();
});

Then('verify the calendar shows a different month', async function () {
  previousMonthYear = await CurrencyTablesPage.getCurrentMonthYear();
  expect(previousMonthYear).not.toBe(initialMonthYear);
});

Then('verify both navigation buttons are enabled', async function () {
  await CurrencyTablesPage.verifyPreviousMonthButtonEnabled();
  await CurrencyTablesPage.verifyNextMonthButtonEnabled();
});

Then('verify the calendar shows the original month', async function () {
  const currentMonthYear = await CurrencyTablesPage.getCurrentMonthYear();
  expect(currentMonthYear).toBe(initialMonthYear);
});
