# Playwright Fundamentals

A starter project for learning end-to-end testing with [Playwright](https://playwright.dev/).

## Project structure

```text
tests/
  example.spec.ts      # Sample Playwright tests
  fixtures/            # Shared test fixtures
  pages/               # Page Object Model classes
test-data/             # Test data files
utils/                 # Reusable helpers
```

Empty folders include a `.gitkeep` file so Git tracks them.

## Getting started

```bash
npm install
npx playwright test
```

To view the HTML test report:

```bash
npx playwright show-report
```
