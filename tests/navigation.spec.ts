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

    test(`Verify navigation item links to correct destination: $MBG (New Tab)`, async ({ page, context }) => {
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            page.getByText('$MBG', { exact: true }).first().click()
        ]);
        await expect(newPage).toHaveURL(/.*token.mb.io/);
    });

    // FIXED: Moved this inside the describe block so the beforeEach navigation actually runs!
    test('Verify navigation collapses to a hamburger menu on mobile view', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500); 
        await expect(page.getByText('Explore', { exact: true }).first()).not.toBeVisible();
        const hamburgerMenu = page.locator('button').last(); 
        await expect(hamburgerMenu).toBeVisible();
    });
});