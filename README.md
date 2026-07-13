# Playwright Fundamentals

A starter project for learning end-to-end testing with [Playwright](https://playwright.dev/).

## Course structure

```text
tests/
  01_Basics/                     # Playwright fundamentals
  02_first_tests/                # First tests
  03_Locators_Commands/          # Locators and commands
  04_Session_Storage/            # Session and storage state
  05_Allure_Reporting/           # Allure reporting
  06_Multiple_Element_/          # Multiple-element handling
  07_WebTables/                  # Web table automation
  08_Web_Select_Frames_Iframe/   # Select controls, frames, and iframes
  09_Frame_Iframe/               # Frame and iframe scenarios
  10_Keyboard_Hover_Drag_Drop/   # Keyboard, hover, drag, and drop
  11_JS_Alerts/                  # JavaScript alerts
  12_Handle_SVG/                 # SVG handling
  13_Shadow_DOM/                 # Shadow DOM
  14_FileUpload/                 # File uploads
  15_File_Download/              # File downloads
  16_Scroll_toElement/           # Scrolling to elements
  17_Expect_Assertions/          # Playwright assertions
  18_Test_hooks/                 # Test hooks
  19_Data_Driven_Testing/        # Data-driven testing
  20_Page_Object_Model/          # Page Object Model
  21_Fixture/                    # Fixtures
  22_Misc_Concepts/              # Additional concepts
  23_Advance_Framework/          # Advanced framework topics
  Projects/                      # Practice projects
  api/                           # API tests
  e2e/                           # End-to-end tests
    example.spec.ts              # Sample Playwright test
  fixtures/                      # Shared test fixtures
  pages/                         # Page Object Model classes
  visual/                        # Visual-regression tests
test-data/uploads/               # Files used in upload tests
utils/                           # Reusable helpers
```

Every empty directory includes a `.gitkeep` file so it is retained by Git.

## Getting started

```bash
npm install
npx playwright test
```

To run a specific spec file:

```bash
npx playwright test "tests/02_first_tests/235_Test_I_PW.spec.ts"
```

To view the HTML test report:

```bash
npx playwright show-report
```

## Current project state

This workspace contains Playwright fundamentals examples covering:
- basic test creation
- annotations and test structure
- first running tests
- multiple contexts and pages
- Playwright assertions and browser configuration
