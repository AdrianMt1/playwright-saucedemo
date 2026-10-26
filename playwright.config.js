const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
    testDir: './tests',
    timeout: 30_000, 
    retries: 1,
    fullyParallel: true, 
    reporter: 'html',

    use:{
        baseURL: process.env.BASE_URL, 
        headless: true, 
        screenshot: 'only-on-failure',
        trace: 'on-first-retry'
    },
        projects: [
        {
            name: 'setup',
            testMatch: /.*\.setup\.js/,
        },
        {
            name: 'chromium',
            use: { storageState: '.auth/user.json' },
            dependencies: ['setup'],
        },
         {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'], storageState: '.auth/user.json' },
            dependencies: ['setup'],
        },
    ],
});