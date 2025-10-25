# AIAgentMCP - Playwright Setup

This project now includes a minimal Playwright Test scaffold.

Quick commands (run in project root):

- Install dependencies:

```powershell
npm install --save-dev @playwright/test
```

- Install browsers required by Playwright:

```powershell
npx playwright install
```

- Run tests:

```powershell
npm test
# or
npm run test:headed
npm run test:debug
```

Files added:

- `playwright.config.js` - Playwright Test configuration.
- `tests/example.spec.js` - Example test visiting playwright.dev.
- `.gitignore` - ignores node_modules and Playwright reports.

Notes:

- I updated `package.json` scripts to include `test`, `test:headed`, `test:debug`, and `pw:install`.
- Run `npm install --save-dev @playwright/test` then `npm run pw:install` to finish the setup.
