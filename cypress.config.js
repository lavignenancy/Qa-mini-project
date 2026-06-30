const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  chromeWebSecurity: false, // This stops browser blocking errors

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
