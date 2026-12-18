import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UCheckbox as UCheckboxFromIndex } from '../src';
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

  it('非受控 defaultChecked 与只读', async () => {
    const wrapper = mount(UCheckbox, { props: { defaultChecked: false } });
    await wrapper.find('input').setValue(true);
    expect(wrapper.find('input').element.checked).toBe(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);

    const readonly = mount(UCheckbox, { props: { modelValue: true, readonly: true } });
    await readonly.find('input').setValue(false);
    expect(readonly.emitted('update:modelValue')).toBeUndefined();
    expect((readonly.find('input').element as HTMLInputElement).checked).toBe(true);
  });

  it('尺寸与原生表单属性', () => {
    const wrapper = mount(UCheckbox, {
      props: {
        size: 'lg',
        name: 'agree',
        value: 'yes',
        required: true,
        ariaLabel: '同意协议',
      },
    });
    expect(wrapper.classes()).toContain('u-checkbox--lg');
    const input = wrapper.find('input');
    expect(input.attributes('name')).toBe('agree');
    expect(input.attributes('value')).toBe('yes');
    expect(input.attributes('required')).toBeDefined();
    expect(input.attributes('aria-label')).toBe('同意协议');
  });

  it('包入口导出组件', () => {
    expect(UCheckboxFromIndex).toBe(UCheckbox);
  });
});
