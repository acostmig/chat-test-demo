import { test, expect } from '@playwright/test';
import { getAllFixtures } from './fixtures';

test.describe('Visual Regression - Markdown Snapshots', () => {
  const fixtures = getAllFixtures();

  for (const fixture of fixtures) {
    test(`should match snapshot for ${fixture.name}`, async ({ page }) => {
      await page.goto('/');

      // Mock API response with fixture data
      await page.route('**/api/chat', (route) => {
        const status = fixture.data.error ? 500 : 200;
        route.fulfill({
          status,
          contentType: 'application/json',
          body: JSON.stringify(fixture.data),
        });
      });

      // Submit question
      const textarea = page.getByLabel('Your Question');
      await textarea.fill(`Test for ${fixture.name}`);
      await page.getByRole('button', { name: 'Ask Question' }).click();

      // Wait for response
      await expect(page.getByRole('heading', { name: 'Response' })).toBeVisible({ timeout: 10000 });

      // Wait a bit for syntax highlighting to render
      await page.waitForTimeout(500);
      await expect(page).toHaveScreenshot(`${fixture.name}.png`, {fullPage:true});
    });
  }

  test('should match full page snapshot with complex response', async ({ page }) => {
    const complexFixture = fixtures.find((f) => f.name === 'complex-markdown-response');

    if (complexFixture) {
      await page.goto('/');

      await page.route('**/api/chat', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(complexFixture.data),
        });
      });

      const textarea = page.getByLabel('Your Question');
      await textarea.fill('Show complex example');
      await page.getByRole('button', { name: 'Ask Question' }).click();

      await expect(page.getByText('Response')).toBeVisible({ timeout: 10000 });
      await page.waitForTimeout(500);

      // Full page snapshot
      await expect(page).toHaveScreenshot('full-page-complex-response.png', {
        fullPage: true,
      });
    }
  });
});
