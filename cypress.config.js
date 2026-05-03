const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "https://www.saucedemo.com/",
    specPattern: 'cypress/e2e/**/*.cy.js',
    watchForFileChanges: false,
    viewportHeight: 932,
    viewportWidth: 430,
  },
});
