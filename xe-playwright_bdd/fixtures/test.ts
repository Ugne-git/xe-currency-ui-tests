import { test as base, Page } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

type AutoFixtures = {
  autoSetup: void;
};

export const test = base.extend<AutoFixtures>({
  autoSetup: [async ({ page }, use) => {
    BasePage.setPage(page);
    await use();
  }, { auto: true }]
});

export { expect } from '@playwright/test';
