import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UCheckbox from '../src/UCheckbox.vue';

describe('UCheckbox', () => {
  it('切换时更新并触发 change', async () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: false, label: '同意' } });
    expect(wrapper.text()).toContain('同意');
    await wrapper.find('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
    expect(wrapper.emitted('change')?.[0]).toEqual([true]);
  });

  it('半选状态写入原生 indeterminate', () => {
    const wrapper = mount(UCheckbox, { props: { indeterminate: true } });
    expect((wrapper.find('input').element as HTMLInputElement).indeterminate).toBe(true);
  });

  it('禁用时不响应点击', async () => {
    const wrapper = mount(UCheckbox, { props: { disabled: true } });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });
});
