# XE Playwright Test Automation

Automated testing framework for XE.com currency exchange rates using Playwright with both TypeScript and BDD (Cucumber) approaches.

## Table of Contents
- [Setup](#setup)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Writing New Tests](#writing-new-tests)

## Setup

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd xe-playwright_bdd
```

2. Install dependencies
```bash
npm install
```

3. Install Playwright browsers
```bash
npx playwright install
```

## Running Tests

### Playwright Tests (TypeScript)
```bash
# Run all tests headless
npm test

# Run tests with visible browser
npm run test:headed

# Run specific test file
npx playwright test xe-currency.spec.ts

# Run with headed mode
npx playwright test xe-currency.spec.ts --headed

### BDD Tests (Cucumber)
```bash
# Run BDD tests headless
npm run test:bdd

# Run BDD tests with visible browser
npm run test:bdd:headed
```

### View Test Reports
```bash
# Playwright HTML report
npx playwright show-report

# Cucumber HTML report
# Open: test-results/cucumber-report.html
```

## Project Structure

### Root Configuration Files
- **package.json** - Project dependencies and npm scripts for Playwright and Cucumber tests
- **package-lock.json** - Locked versions of all dependencies
- **playwright.config.ts** - Playwright test configuration (timeout, browsers, output directory to C:/Temp)
- **tsconfig.json** - TypeScript compiler configuration
- **cucumber.js** - Cucumber BDD test runner configuration
- **.gitignore** - Git ignore rules for node_modules, test results, reports
- **README.md** - Project documentation

### Page Objects (`pages/`)
- **BasePage.ts** - Base page class with common methods (goto, setPage, handleCookiesConsent)
- **CurrencyTablesPage.ts** - Page object for XE currency tables with locators and methods for currency/date selection, EUR rate verification, and calendar navigation

### Tests (`tests/`)
- **xe-currency.spec.ts** - Playwright tests

### BDD Tests (`features/`)
- **xe-currency.feature** - Cucumber feature file with BDD scenarios
- **step_definitions/xe-currency.steps.ts** - Step definitions implementing Given/When/Then steps
- **support/hooks.ts** - Cucumber lifecycle hooks (Before/After for browser, AfterStep for colored logging)

### Fixtures (`fixtures/`)
- **test.ts** - Custom Playwright test fixture providing test-scoped page objects

### Types (`types/`)
- **currencies.ts** - Currency enums (CurrencyCode) and names mapping (CurrencyNames) for 25+ currencies

### Generated/Output Folders
- **node_modules/** - Installed npm dependencies
- **playwright-report/** - HTML test reports
- **test-results/** - Test execution artifacts (stored in C:/Temp per config)
- **.vscode/** - VS Code workspace settings
- **.github/** - GitHub-related configuration

## Writing New Tests

### Option 1: Playwright Tests (TypeScript)

**Location:** `tests/` folder

### Option 2: BDD Tests (Cucumber)

**Location:** `features/` folder

**1. Create Feature File** (`features/my-feature.feature`)

**2. Create Step Definitions** (`features/step_definitions/my-steps.ts`)
```typescript

### Creating New Page Objects

**Location:** `pages/` folder


**Issue:** Windows locks test result folders, especially with OneDrive sync.

**Solutions:**
1. Force delete test results:
```powershell
Remove-Item -Path "test-results" -Recurse -Force -ErrorAction SilentlyContinue
```

2. Close File Explorer windows viewing the `test-results` folder

3. Pause OneDrive sync temporarily, or exclude `test-results` folder from sync

4. Add to `.gitignore` if not already present:
```
test-results/
playwright-report/
```