// Serves the repository folder and runs the checks in Chromium.
// Locally, set PW_CHROME=/path/to/chrome to use a browser you already have.
const { defineConfig } = require('@playwright/test');

const port = 4173;
const launchOptions = {
  args: ['--no-sandbox', `--host-resolver-rules=MAP mprsh19.github.io 127.0.0.1`],
};
if (process.env.PW_CHROME) launchOptions.executablePath = process.env.PW_CHROME;

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${port}`,
    viewport: { width: 1366, height: 800 },
    launchOptions,
  },
  webServer: {
    command: 'node tests/serve.js',
    url: `http://localhost:${port}/index.html`,
    env: { PORT: String(port) },
    reuseExistingServer: !process.env.CI,
  },
});
