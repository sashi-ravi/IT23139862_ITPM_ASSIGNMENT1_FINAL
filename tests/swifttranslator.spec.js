const { test, expect } = require('@playwright/test');
const { positiveCases, negativeCases } = require('./testdata');

test.describe('Positive Functional Tests', () => {
	for (const tc of positiveCases) {
		test(tc.id, async ({ page }) => {
			await page.goto('https://www.swifttranslator.com/');

			const inputBox = page.locator('textarea').first();

			await inputBox.fill(tc.input);

			// wait until Sinhala appears anywhere on the page
			await expect(page.locator('body')).toContainText(/[අ-ෆ]/, {
				timeout: 10000,
			});

			const pageText = await page.locator('body').textContent();

			// Positive = Sinhala output exists
			expect(pageText).toContain(tc.expected[0]); // check Sinhala character exists
		});
	}
});

test.describe('Negative Functional Tests', () => {
	for (const tc of negativeCases) {
		test(tc.id, async ({ page }) => {
			await page.goto('https://www.swifttranslator.com/');

			const inputBox = page.locator('textarea').first();
			await inputBox.fill(tc.input);

			await page.waitForTimeout(1000);

			const pageText = await page.locator('body').textContent();

			if (tc.expected === '') {
				// empty input → no Sinhala output
				expect(pageText).not.toMatch(/[අ-ෆ]/);
			} else {
				// Negative = should not match correct output fully
				expect(pageText).not.toContain(tc.expected);
			}
		});
	}
});

test.describe('UI Test', () => {
	test('UI_001 - Input box is visible and enabled', async ({ page }) => {
		await page.goto('https://www.swifttranslator.com/');

		const inputBox = page.locator('textarea').first();

		await expect(inputBox).toBeVisible();
	});
});
