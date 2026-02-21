import { test, expect } from '@playwright/test';

test.describe('Northeast Community Engagement E2E', () => {

    const testEmail = `testuser_${Date.now()}@example.com`;
    const testPassword = 'Password123!';

    test('should allow a user to register, log in, and visit the dashboard', async ({ page }) => {
        // 1. Register User
        await page.goto('/register');

        await page.fill('input[name="name"]', 'Test User');
        await page.fill('input[name="email"]', testEmail);
        await page.fill('input[name="password"]', testPassword);
        await page.fill('input[name="confirmPassword"]', testPassword);

        await page.click('button[type="submit"]');

        // Expect success message and redirect
        await expect(page.locator('text=Account created successfully')).toBeVisible({ timeout: 10000 });
        await expect(page).toHaveURL(/\/login/);

        // 2. Login User
        await page.fill('input[name="email"]', testEmail);
        await page.fill('input[name="password"]', testPassword);
        await page.click('button[type="submit"]');

        // Expect redirect to dashboard
        await expect(page).toHaveURL(/\/dashboard/);

        // Expect to see the user's name on dashboard
        await expect(page.locator('text=Welcome, Test User')).toBeVisible();

        // 3. Navigate to Post Event
        await page.click('text=Host an Event');
        await expect(page).toHaveURL(/\/events\/new/);

        // 4. Fill Event Form
        await page.fill('input[name="title"]', 'E2E Testing Event');
        await page.fill('textarea[name="description"]', 'This event was created by an automated Playwright test.');
        await page.fill('input[name="date"]', '2027-12-31');
        await page.fill('input[name="time"]', '12:00');
        await page.fill('input[name="location"]', '123 Test Street');
        await page.selectOption('select[name="category"]', 'Community');

        await page.click('button[type="submit"]:has-text("Publish Event")');

        // Expect redirect to events list
        await expect(page).toHaveURL(/\/events/);

        // Expect to see the new event
        await expect(page.locator('text=E2E Testing Event')).toBeVisible();
    });

});
