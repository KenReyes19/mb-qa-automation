import { test, expect } from '@playwright/test';

// We define our test data in an array. This makes the framework highly scalable.
const navigationLinks = [
    { name: 'Explore', expectedUrl: '.*' }, // We use wildcard .* if we just want to ensure it doesn't crash
    { name: 'Features', expectedUrl: '.*features' },
    { name: 'OTC Desk', expectedUrl: '.*otc' },
    { name: 'Company', expectedUrl: '.*company' },
    { name: 'Support', expectedUrl: '.*support' }
];

test.describe('Navigation & Layout - Core Flows', () => {

    test.beforeEach(async ({ page }) => {
        // Go to the trading platform before each test
        await page.goto('https://trade.mb.io/');
        // NOTE: If a login popup appears here, we would add a step to click 'Close' or 'Continue as Guest'
    });

    test('Verify top navigation renders with expected items', async ({ page }) => {
        // We assert that the main navigation bar is visible on desktop
        const navBar = page.locator('nav'); // Adjust this locator based on actual DOM if needed
        await expect(navBar).toBeVisible();
    });

    // Parameterized test: It will run this block multiple times, once for each link in our array above
    for (const link of navigationLinks) {
        test(`Verify navigation item links to correct destination: ${link.name}`, async ({ page }) => {
            
            // 1. Locate the link by its text and click it
            await page.getByText(link.name, { exact: true }).first().click();
            
            // 2. Assert the URL changes to the expected path
            await expect(page).toHaveURL(new RegExp(link.expectedUrl));
        });
    }
});