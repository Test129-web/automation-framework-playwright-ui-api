# Automation Framework – UI + API

## Prerequisites
- Node.js 18+
- VS Code

## Setup
npm install
npx playwright install

## Run All Tests
npm test

## Run UI Tests Only
npm run test:ui

## Run API Tests Only
npm run test:api

## View Test Report
npm run report

## Tech Stack
- Playwright (UI Automation)
- Axios (API Automation)
- JavaScript
- Allure Reporting
- Node.js

## Allure Reporting

## Setup
npm install
npx playwright install

## Run Tests (Browser Opens)
npx playwright test --headed

## Run UI Tests Only
npx playwright test src/tests/ui --headed

## Run Tests in Chrome Only
npx playwright test --project=Chromium --headed

## Generate Allure Report
npx playwright test
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report

## Reports
- HTML: reports/html-report/index.html
- Allure: allure-report/index.html

#Run tests
npx playwright test --headed
npx playwright test src/tests/ui --headed
npx playwright test --project=chromium --headed
npx playwright test
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report


## CI
Framework is CI-ready and can be executed in GitHub Actions or Jenkins.
