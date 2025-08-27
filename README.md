## Techbuggs Automate

End‑to‑end BDD test automation for the Techbuggs website using Cucumber (Gherkin), Selenium WebDriver, and the Page Object Model (POM).

### Prerequisites
- Node.js 18+ and npm
- Google Chrome installed

Notes:
- Selenium 4 uses Selenium Manager to auto‑resolve the appropriate ChromeDriver. No manual driver setup is typically required.

### Install
```bash
npm install
```

### Scripts
- `npm test`: Run all features with default config.
- `npm run test:verbose`: Progress + summary formatters.
- `npm run test:headless`: Pass a headless flag via world parameters.
- `npm run clean`: Remove `reports/` and `node_modules/`.
- `npm run install:clean`: Clean and reinstall dependencies.



### Running tests
```bash
# default
npm test

# parallel
npm run test:parallel

# verbose output
npm run test:verbose
```

Reports are generated at `reports/cucumber-report.html`.

Headless runs: the `test:headless` script passes `{ headless: true }` via world parameters. Ensure your driver respects this flag (see `src/support/driver.js`).

### Project structure
```
Techbuggs Automate/
  cucumber.mjs                # Cucumber config (paths, formatters, parallel, timeouts)
  features/
    techbuggs_registration.feature   # Gherkin scenarios
    step_definitions/                # Step definitions
  src/
    pages/                    # Page Objects (POM)
      HomePage.js
      TrainingPage.js
      RegistrationFormPage.js
    support/
      driver.js               # WebDriver lifecycle and options
      hooks.js                # Cucumber hooks and timeouts
```

### Configuration
- `cucumber.mjs` controls feature paths, step loading, formatters, parallelism, and timeouts.
- Timeouts are generous to handle real browser interactions. Adjust as needed.

### Adding scenarios
1. Create or update a `.feature` file under `features/` using Gherkin.
2. Implement or reuse step definitions under `features/step_definitions/`.
3. Encapsulate page interactions inside Page Objects under `src/pages/`.

### Troubleshooting
- Chrome not found: ensure Chrome is installed and on a supported version.
- Driver errors: Selenium Manager should fetch a compatible driver; make sure you are online on first run.
- Windows clean script: use the PowerShell command above or install `rimraf`.

### License
ISC


