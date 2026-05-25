# Playwright TypeScript BDD Automation Framework

BDD automation framework using Playwright, TypeScript, Cucumber, Page Object Model, API tests, and Allure reporting.

## Tech Stack

- Playwright
- TypeScript
- Cucumber BDD
- Page Object Model
- Allure Reports
- Faker test data

## Framework Features

- UI automation
- API automation
- Smoke and regression suites
- Network interception validation
- Multi-browser context validation
- File upload validation
- Dynamic test data generation
- Screenshots, traces, and videos for failed UI scenarios
- Console stdout attachment in Allure reports

## Project Structure

- `src/features/` - Cucumber feature files
- `src/steps/` - Cucumber step definitions
- `src/hooks/` - Cucumber hooks and Playwright browser setup
- `src/pages/` - Page Object Model classes
- `src/api/` - API clients and API helpers
- `config/env.ts` - environment URL configuration
- `cucumber.js` - Cucumber runner configuration
- `playwright.config.ts` - Playwright Test runner configuration for `.spec.ts` tests

## Installation

```bash
npm install
npx playwright install
```

## Environment Configuration

Default URLs are configured in `config/env.ts`.

```text
BASE_URL=https://www.automationexercise.com/
API_URL=https://www.automationexercise.com/api/
```

You can override them by creating a local `.env` file with the same variable names.

## Running Tests

Run all configured Cucumber scenarios:

```bash
npm test
```

Run UI scenarios:

```bash
npm run test:ui
```

Run API scenarios:

```bash
npm run test:api
```

Run smoke scenarios:

```bash
npm run test:smoke
```

Run regression scenarios:

```bash
npm run test:regression
```

Run tests in headed browser mode:

```bash
npm run test:headed
```

## Allure Reporting

Run tests with the Allure Cucumber reporter, generate the report, and open it:

```bash
npm run test:allure
```

Generate and open an existing Allure report manually:

```bash
npm run allure:generate
npm run allure:open
```

Console output printed with `console.log(...)` is captured per scenario and attached to the Allure report as a text attachment, regardless of whether the scenario passes or fails.

## Failure Artifacts

For failed UI scenarios, the hooks attach:

- screenshot
- Playwright trace
- video
- captured stdout from `console.log(...)`

Generated artifacts are ignored by Git, including:

- `allure-results/`
- `allure-report/`
- `reports/`
- `stdout`
- Playwright test result folders

## Useful Commands

Clean generated reports:

```bash
npm run clean
```

Validate TypeScript:

```bash
npx tsc --noEmit
```
