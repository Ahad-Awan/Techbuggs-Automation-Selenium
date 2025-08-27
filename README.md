## Techbuggs Automate

End‑to‑end BDD test automation for the Techbuggs website using Cucumber (Gherkin), Selenium WebDriver, and the Page Object Model (POM).

### What this repository contains
- Feature files written in Gherkin
- Step Definitions using Cucumber
- Page Objects wrapping Selenium WebDriver interactions
- Cucumber configuration and HTML report generation

---

## Prerequisites
- Node.js 18+ and npm
- Google Chrome (latest stable)

Notes:
- Selenium 4 uses Selenium Manager to auto‑resolve the appropriate ChromeDriver. No manual driver setup is typically required.

---

## Clone and Setup

### 1) Clone the repository
```bash
git clone <your-repo-url>.git
cd "Techbuggs Automate"
```

If you already have the folder locally, simply open it in your IDE and continue.

### 2) Install dependencies
```bash
npm install
```

If installation fails behind a proxy/firewall, configure npm proxy or try again on an open network.

---

## How to Run

### Run all tests (default)
```bash
npm test
```

### Parallel run (2 workers)
```bash
npm run test:parallel
```

### Verbose output (progress + summary)
```bash
npm run test:verbose
```

### Headless run
```bash
npm run test:headless
```

Reports are generated at `reports/cucumber-report.html` after the run.

Headless runs: the `test:headless` script passes `{ headless: true }` via world parameters. Ensure your driver respects this flag (see `src/support/driver.js`).

---

## npm Scripts
- `npm test`: Run all features with default config
- `npm run test:verbose`: Progress + summary formatters
- `npm run test:parallel`: Execute scenarios using two parallel workers
- `npm run test:headless`: Run tests with headless browser enabled
- `npm run clean`: Remove `reports/` and `node_modules/`
- `npm run install:clean`: Clean and reinstall dependencies

Windows note for `clean`:
- The provided `clean` script uses `rm -rf`, which is POSIX. On Windows PowerShell use:
```powershell
Remove-Item -Recurse -Force reports, node_modules
```
Or install `rimraf` and update `clean` to `rimraf reports node_modules`.

---

## Project Structure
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

---

## Adding or Modifying Tests
1. Create or update a `.feature` file under `features/` using Gherkin.
2. Implement or reuse step definitions under `features/step_definitions/`.
3. Encapsulate page interactions inside Page Objects under `src/pages/`.
4. Keep selectors and navigation logic inside Page Objects to maintain readability.

---

## Environment and Configuration Notes
- Chrome version: keep Chrome updated to avoid driver mismatches.
- Network access: first run may download drivers via Selenium Manager; ensure internet connectivity.
- Headless vs headed: switch using the npm scripts above.

---

## Troubleshooting
- Chrome not found or cannot start:
  - Ensure Chrome is installed and can be launched manually.
  - If running headless on Windows Server, ensure required system dependencies are present.
- Driver errors (e.g., version mismatch):
  - Selenium Manager should fetch a compatible driver. Re‑run with internet access.
- Timeout errors:
  - Increase Cucumber timeout in `cucumber.mjs` or optimize waits in Page Objects.
- Windows `clean` script fails:
  - Use the PowerShell command above or add `rimraf`.

---

## License
ISC
