# Cypress Automation Fundamentals Mini Project

## What I Learned
* **Test Isolation**: Splitting different features into independent `it()` blocks prevents tests from crashing.
* **Implicit Waiting**: Relying on built-in Cypress retry logic is much better than using hardcoded pauses like `cy.wait(5000)`.
* **Dynamic Interactivity**: Learned how to manipulate complex UI elements like range sliders using `.invoke()` and `.trigger()`.
* **Robust Selectors**: Using IDs and unique tags ensures automation scripts do not break during structural webpage changes.

## How to Setup and Run This Project
1. Open your terminal inside this project folder directory.
2. Install all required dependencies:
   ```bash
   npm install
   ```
3. Open the interactive visual Test Runner window dashboard:
   ```bash
   npm run cy:open
   ```
4. Select E2E Testing, choose your preferred browser, and click on `mini_project.cy.js` to run the automated tests.
