const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    setupNodeEvents(on, config) {
      return config;
    },
  },
  defaultCommandTimeout: 15000,
  retries: { runMode: 2, openMode: 0 },
});
