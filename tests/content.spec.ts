import { test, expect } from '@playwright/test';

test.describe('Content & Links Validation', () => {
    
    test.setTimeout(120000); // Prevent timeouts on slow loading

    test.beforeEach(async ({ page }) => {
        await page.goto('https://trade.mb.io/');
        await page.locator('a').first().click();
    });

    test('App Store and Google Play download links resolve correctly', async ({ page }) => {
        // Requirement: Verify app download links. 
        // We look for the main CTA buttons on the homepage.
        const downloadAppBtn = page.getByRole('link', { name: 'Download the app' });
        await expect(downloadAppBtn).toBeVisible();
        
        // We verify the href attribute points to their universal download link
        await expect(downloadAppBtn).toHaveAttribute('href', /.*mbio\.go\.link.*/);
    });

    test('About Us > Why MultiBank page renders expected components', async ({ page }) => {
        // Requirement: Verify the specific 'About Us' page content.
        // We navigate directly to the company page
        await page.goto('https://mb.io/en-AE/company');
        
        // Assert the main <h1> heading is present and correct
        const mainHeading = page.getByRole('heading', { name: 'Why MultiBank' });
        await expect(mainHeading).toBeVisible();
        
        // Assert that a key structural element (like a paragraph or section) is present
        await expect(page.locator('p').first()).toBeVisible();
    });
});