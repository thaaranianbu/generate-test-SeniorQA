# Generate Senior QA Test

This exercise evaluates how I approach test design, automation, and communication. As you expect to leave the repository runnable so you can execute my tests without manual intervention.

## Scope
Automate Playwright coverage for the Generate Wealth public signup form:
https://www.generatewealth.co.nz/kiwisaver/join/

Focus on the first step of the flow and the *Continue* button validation behaviour. You do not need to test subsequent steps of the form.

## Prerequisites
- Node.js 18+
- npm 9+ (ships with Node 18)
- Chromium/WebKit/Firefox browsers installed via Playwright (`npx playwright install`).

If you lack any of the above, install them before you begin.

## Getting Started
```bash
npm install
npx playwright install
npx playwright test --project=chromium --grep '@smoke' #To run the smoke test
```
Feel free to replace the placeholder test in `tests/example.spec.ts` with your own structure.

## Core Tasks
1. **Validation coverage** – Validates the error validation against the field and for Email address, the script checks the invalid formating.
2. **Happy path smoke** – Entered all the mandatory fields like Personal Info, consent to staisfy the happy path.
3. **Accessibility and UX observations** – I did not have handson on automating Accessibility testing, however I managed to take a screenshot of how the page validation look,after clicking Continue and note any UI issues.**
4. **Reporting** –  After test execution, the report will automatically open in the default browser.
  reporter: [['html', {open: 'always'}]],
    

## Deliverables
- Automated tests located under `tests/` 

## What We Look For
- Clear structure and naming in tests.
- Meaningful assertions that prove validation behaviour.
- Resilience to minor UI timing changes (use locators effectively, avoid brittle selectors).
- Thoughtful comments only where they add clarity.
- Clean git history (optional but appreciated) that reflects your thinking.

## How to Submit
You can either:
1. Submit via Github at a public URL which we can access
2. Or just send back a compressed ZIP file of the completed work (without node_modules if possible!)

**Spend NO MORE THAN 1 HOUR on this task** - don't worry if you don't hit all the requirements perfectly, this is to simply show you have some understanding of automated tests. 

Thanks for taking the time to complete the test, and feel free to show your personality in the approach you take.


