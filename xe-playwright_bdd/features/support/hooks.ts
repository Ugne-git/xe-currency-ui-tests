import { Before, After, AfterStep, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { BasePage } from '../../pages/BasePage';

setDefaultTimeout(60000);

let browser: Browser;
let page: Page;

Before(async function () {
  console.log('Starting new scenario...');
  browser = await chromium.launch({ headless: process.env.HEADED !== 'true' });
  page = await browser.newPage();
  BasePage.setPage(page);
});

After(async function () {
  console.log('Scenario completed');
  await page.close();
  await browser.close();
});

AfterStep(async function ({ result, pickleStep }) {
  const stepKeyword = (pickleStep as any).keyword || '';
  const stepText = pickleStep.text || '';
  const colors = {
    PASSED: '\x1b[32m', // Green
    FAILED: '\x1b[31m', // Red
    SKIPPED: '\x1b[34m', // Blue
    PENDING: '\x1b[33m', // Yellow
    UNDEFINED: '\x1b[35m', // Magenta
    AMBIGUOUS: '\x1b[35m' // Magenta
  };
  const reset = '\x1b[0m';
  
  const status = result.status.toUpperCase();
  const color = colors[status as keyof typeof colors] || reset;
  console.log(`${color}  ✓ ${status}${reset}: ${stepKeyword.trim()} ${stepText}`);
});
