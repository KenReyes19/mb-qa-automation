import { test, expect } from '@playwright/test';

test.describe('Negative & Edge Cases', () => {
    test('Invalid route handling returns 404 status or safely redirects', async ({ page }) => {
        const response = await page.goto('https://trade.mb.io/this-page-does-not-exist');
        
        // A robust app will either return a 404 HTTP status OR redirect to a safe landing page
        const is404Status = response?.status() === 404;
        const currentUrl = page.url();
        const isRedirected = currentUrl === 'https://trade.mb.io/' || currentUrl.includes('login');
        
        // Assert that the app handled the bad URL gracefully, rather than crashing
        expect(is404Status || isRedirected).toBeTruthy();
    });

    
    test('Viewport regression at mobile breakpoint', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto('https://trade.mb.io/', { waitUntil: 'domcontentloaded' });
        await page.getByRole('link', { name: 'Logo' }).first().click();
        
        // Assert the desktop menu is hidden and hamburger is present
        await expect(page.getByText('Explore', { exact: true }).first()).not.toBeVisible();
        await expect(page.locator('button').last()).toBeVisible(); 
    });
});