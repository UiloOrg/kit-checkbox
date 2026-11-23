import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const checkbox = (page: Page, label: string) =>
  page
    .locator('.u-checkbox')
    .filter({ has: page.locator(`.u-checkbox__label:text-is("${label}")`) });

test('checkbox：状态、点击区与禁用对比度', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const empty = checkbox(page, '未选中');
  const box = empty.locator('.u-checkbox__box');
  const borderBefore = await box.evaluate((el) => getComputedStyle(el).borderTopColor);
  await empty.hover();
  const borderAfter = await box.evaluate((el) => getComputedStyle(el).borderTopColor);
  expect(borderAfter).not.toBe(borderBefore);
  await captureStep(page, testInfo, '02-hover');

  const expanded = await box.evaluate((el) => getComputedStyle(el, '::before').inset);
  expect(expanded).toContain('-8px');

  await empty.click();
  await expect(empty.locator('input')).toBeChecked();
  await captureStep(page, testInfo, '03-selected');

  const disabled = checkbox(page, '禁用已选中');
  const mark = await disabled
    .locator('.u-checkbox__box')
    .evaluate((el) => getComputedStyle(el, '::after').borderLeftColor);
  const muted = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--uilo-color-text-muted').trim(),
  );
  expect(muted).not.toBe('');
  expect(mark).not.toBe('rgb(255, 255, 255)');
  expect(mark).toBe(
    await page.evaluate(() => {
      const probe = document.createElement('span');
      probe.style.color = 'var(--uilo-color-text-muted)';
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    }),
  );

  const disabledInput = disabled.locator('input');
  await expect(disabledInput).toBeDisabled();
  await expect(disabledInput).toBeChecked();
  await captureStep(page, testInfo, '04-disabled');

  expect(errors).toEqual([]);
});
