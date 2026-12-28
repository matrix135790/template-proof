// Browser tests: a real browser at phone sizes, driving the page the way a person would.
// `npm test` runs everything; `npm start` serves the page the way these tests see it.
const { defineConfig, devices } = require('@playwright/test');

// The phone projects take their screen, pixel density, touch input and user agent from Playwright's
// own device descriptors. The engine stays Chromium for both, so CI installs one browser; nothing
// here depends on a Safari-only behaviour, and the iPhone profile keeps the iPhone's screen and
// user agent.
function phone(name) {
  const { defaultBrowserType, ...device } = devices[name];
  return device;
}

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    locale: 'en-US',
  },
  projects: [
    { name: 'pixel-7', use: phone('Pixel 7') },
    { name: 'iphone-13', use: phone('iPhone 13') },
  ],
  webServer: {
    command: 'node serve.js',
    url: 'http://127.0.0.1:4173/index.html',
    reuseExistingServer: !process.env.CI,
    timeout: 15000,
  },
});
