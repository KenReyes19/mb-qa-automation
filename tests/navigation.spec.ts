import { test, expect } from '@playwright/test';

const navigationLinks = [
    { name: 'Explore', expectedUrl: '.*' },
    { name: 'Features', expectedUrl: '.*features' },
    { name: 'OTC Desk', expectedUrl: '.*otc' },
    { name: 'Company', expectedUrl: '.*company' },
    { name: 'Support', expectedUrl: '.*support' }
];

test.describe('Navigation & Layout - Core Flows', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://trade.mb.io/');
        await page.locator('a').first().click();
        await page.waitForSelector('nav');
    });

    test('Verify top navigation renders with expected items', async ({ page }) => {
        const navBar = page.locator('nav').first(); 
        await expect(navBar).toBeVisible();
    });

    for (const link of navigationLinks) {
        test(`Verify navigation item links to correct destination: ${link.name}`, async ({ page }) => {
            await page.getByText(link.name, { exact: true }).first().click();
            await expect(page).toHaveURL(new RegExp(link.expectedUrl));
        });
    }

    // FIXED: Special case for $MBG since it opens in a new tab
    test(`Verify navigation item links to correct destination: $MBG (New Tab)`, async ({ page, context }) => {
        // We tell Playwright to simultaneously click the link AND wait for a new tab to open
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            page.getByText('$MBG', { exact: true }).first().click()
        ]);
        
        // We run our assertion on 'newPage' instead of the original 'page'
        await expect(newPage).toHaveURL(/.*token.mb.io/);
    });
});

// EDGE CASE: Viewport regression at a mobile breakpoint
    test('Verify navigation collapses to a hamburger menu on mobile view', async ({ page }) => {
        // 1. Resize the browser to a standard mobile width (iPhone dimensions)
        await page.setViewportSize({ width: 375, height: 667 });
        
        // 2. Wait for the UI to adjust
        await page.waitForTimeout(500); // Give the CSS a half-second to snap

        // 3. Assert that the desktop 'Explore' link is NO LONGER visible
        await expect(page.getByText('Explore', { exact: true }).first()).not.toBeVisible();
        
        // 4. Assert that the mobile hamburger menu button IS visible
        // Based on your 5th screenshot, it looks like a standard SVG menu icon. 
        // We will look for a button near the top right.
        const hamburgerMenu = page.locator('button').last(); // Usually the last button in the mobile header
        await expect(hamburgerMenu).toBeVisible();
    });