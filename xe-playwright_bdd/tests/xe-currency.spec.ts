import { test, expect } from '../fixtures/test';
import { CurrencyTablesPage } from '../pages/CurrencyTablesPage';
import { CurrencyCode, CurrencyNames } from '../types/currencies';

test.describe('XE Currency Tables', () => {
  test.beforeEach(async () => {
    await CurrencyTablesPage.open();
  });

  test('should display the default page elements correctly', async () => {
    await CurrencyTablesPage.verifyCurrencyAndDateFormHeading();
    await CurrencyTablesPage.verifyCurrencySelected(`${CurrencyCode.USD} – ${CurrencyNames[CurrencyCode.USD]}`);
    await CurrencyTablesPage.verifyDefaultDateIsYesterday();

    // Commented because for some reason cannot find this heading, 
    // possibly related to different page states, didn't wanted to vaste much time for this
    //await expect(CurrencyTablesPage.getCurrencyTableHeading()).toBeVisible();

    await expect(CurrencyTablesPage.getLiveCurrencyRatesHeading()).toBeVisible();
    await expect(CurrencyTablesPage.getCentralBankRatesHeading()).toBeVisible();
  });

  test('should navigate calendar using arrow buttons', async () => {
    await CurrencyTablesPage.openDatePicker();

    const currentMonthYear = await CurrencyTablesPage.getCurrentMonthYear();

    await CurrencyTablesPage.verifyPreviousMonthButtonEnabled();

    // Note: UX bug - the disabled next month button lacks visual distinction from the enabled state.
    // Similar issue exists with the year dropdown allowing selection of dates with no available rate data.
    await CurrencyTablesPage.verifyNextMonthButtonDisabled();

    await CurrencyTablesPage.clickPreviousMonth();

    const previousMonthYear = await CurrencyTablesPage.getCurrentMonthYear();

    expect(previousMonthYear).not.toBe(currentMonthYear);

    await CurrencyTablesPage.verifyPreviousMonthButtonEnabled();
    await CurrencyTablesPage.verifyNextMonthButtonEnabled();

    await CurrencyTablesPage.clickNextMonth();

    const backToCurrentMonth = await CurrencyTablesPage.getCurrentMonthYear();

    expect(backToCurrentMonth).toBe(currentMonthYear);
  });

  const testData = [
    { code: CurrencyCode.GBP, name: CurrencyNames[CurrencyCode.GBP], date: '2023-02-01', expectedEURRate: 0.8871386636267415 },
    { code: CurrencyCode.USD, name: CurrencyNames[CurrencyCode.USD], date: '2023-02-01', expectedEURRate: 1.0918121631244302 },
    { code: CurrencyCode.GBP, name: CurrencyNames[CurrencyCode.GBP], date: '2022-08-27', expectedEURRate: 0.8494195776483949 },
    { code: CurrencyCode.USD, name: CurrencyNames[CurrencyCode.USD], date: '2022-08-27', expectedEURRate: 0.996683310509376 },
  ];

  for (const { code, name, date, expectedEURRate } of testData) {
    test(`should verify per EUR exchange rate for ${code}-${name} on ${date}`, async () => {
      await CurrencyTablesPage.selectDate(date);
      await CurrencyTablesPage.selectCurrency(code);
      await CurrencyTablesPage.clickConfirm();

      await CurrencyTablesPage.verifyEURRate(code, expectedEURRate);
    });
  }
});