export default {
  default: {
    paths: ["features/**/*.feature"],
    require: ["src/support/hooks.js", "features/step_definitions/**/*.js"],
    format: ["progress", "html:reports/cucumber-report.html"],
    parallel: 1,
    publishQuiet: true,
    timeout: 300000,
    worldParameters: {
      stepTimeout: 60000,
    },
  },
};
