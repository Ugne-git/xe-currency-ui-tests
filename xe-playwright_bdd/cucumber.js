module.exports = {
  default: {
    require: ['features/support/**/*.ts', 'features/step_definitions/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: ['summary', 'html:test-results/cucumber-report.html'],
    formatOptions: {
      snippetInterface: 'async-await',
      colorsEnabled: true
    }
  },
};
