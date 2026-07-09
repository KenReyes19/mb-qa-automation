import { test, expect } from '@playwright/test';

test.describe('Trading Functionality - Public Data List', () => {
    test.setTimeout(120000);

    test.beforeEach(async ({ page }) => {
        await page.goto('https://trade.mb.io/', { waitUntil: 'domcontentloaded' });
        await page.getByRole('link', { name: 'Logo' }).first().click();
        await page.getByText('Explore', { exact: true }).first().click();
        await page.waitForTimeout(2000);
    });

    test('Verify crypto trading pairs and categories load', async ({ page }) => {
        // Validate Categories (e.g., Hot, Gainers)
        await expect(page.getByText('Hot', { exact: true }).first()).toBeVisible();
        
        // Validate Data Fields (e.g., BTC, Price rendering)
        const btcRow = page.getByText('BTC').first();
        await expect(btcRow).toBeVisible();
        
        // Validate entry points work (Clicking a pair opens its details)
        await btcRow.click();
        await expect(page).toHaveURL(/.*explore\/BTC/);
    });
});