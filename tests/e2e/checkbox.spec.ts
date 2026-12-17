import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const checkbox = (scope: ReturnType<Page['locator']>, label: string) =>
  scope
    .locator('.u-checkbox')
    .filter({ has: scope.page().locator(`.u-checkbox__label:text-is("${label}")`) });

test('checkbox：状态、点击区、尺寸与禁用对比度', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const empty = checkbox(page.locator('#app'), '未选中');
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

  const states = page.locator('#states');
  await expect(states.locator('.u-checkbox')).toHaveCount(4);
  const disabled = checkbox(states, '禁用已选中');
  const mark = await disabled
    .locator('.u-checkbox__box')
    .evaluate((el) => getComputedStyle(el, '::after').borderLeftColor);
  const muted = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--uilo-color-text-muted').trim(),
  );
  expect(muted).not.toBe('');
  expect(mark).not.toBe('rgb(255, 255, 255)');
  await expect(disabled.locator('input')).toBeDisabled();
  await expect(disabled.locator('input')).toBeChecked();
  await captureStep(page, testInfo, '04-disabled');

  const sizes = page.locator('#sizes');
  await expect(sizes.locator('.u-checkbox--sm')).toHaveCount(1);
  await expect(sizes.locator('.u-checkbox--lg')).toHaveCount(1);
  await captureStep(page, testInfo, '05-sizes');

  const readonly = checkbox(states, '只读已选中');
  const readonlyInput = readonly.locator('input');
  await expect(readonlyInput).toHaveAttribute('aria-readonly', 'true');
  await expect(readonlyInput).toBeChecked();
  await readonly.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '06-readonly-before', {
    selector: '#states .u-checkbox.is-readonly',
    kind: 'before',
  });
  await readonly.click();
  await expect(readonlyInput).toBeChecked();
  await captureStep(page, testInfo, '07-readonly-after', {
    selector: '#states .u-checkbox.is-readonly',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
