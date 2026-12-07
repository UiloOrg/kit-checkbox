<script lang="ts">
/** 复选框属性。 */
export interface Props {
  /**
   * 选中状态；传入时受控。
   * @en Checked state; controlled when provided.
   */
  modelValue?: boolean;
  /**
   * 默认选中状态。
   * @default false
   * @en Default checked state.
   */
  defaultChecked?: boolean;
  /** 标签文本。 */
  label?: string;
  /**
   * 半选状态。
   * @default false
   */
  indeterminate?: boolean;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
  /** 原生 value。 */
  value?: string;
  /** 原生 required。 */
  required?: boolean;
  /** 只读。 */
  readonly?: boolean;
  /** 屏幕阅读器名称。 */
  ariaLabel?: string;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
}

/** 复选框事件。 */
export interface Emits {
  /** 选中状态变化。 */
  'update:modelValue': [value: boolean];
  /** 用户操作后的状态。 */
  change: [value: boolean];
}

/** 复选框插槽。 */
export interface Slots {
  /** 自定义标签内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize } from '@uilo/kit-config';
import { computed, onMounted, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  defaultChecked: false,
  label: '',
  indeterminate: false,
  disabled: false,
  value: '',
  required: false,
  readonly: false,
  ariaLabel: '',
  size: 'md',
});
const emit = defineEmits<Emits>();

const props = useComponentProps('UCheckbox', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UCheckbox');

defineSlots<Slots>();

const input = ref<HTMLInputElement>();
const innerChecked = ref(props.defaultChecked);
const checked = computed(() => props.modelValue ?? innerChecked.value);

const syncIndeterminate = (): void => {
  if (input.value) input.value.indeterminate = props.indeterminate;
};

watch(() => props.indeterminate, syncIndeterminate);
onMounted(syncIndeterminate);

const onChange = (event: Event): void => {
  const target = event.target as HTMLInputElement;
  if (props.readonly) {
    target.checked = checked.value;
    return;
  }
  if (props.modelValue === undefined) innerChecked.value = target.checked;
  emit('update:modelValue', target.checked);
  emit('change', target.checked);
};
</script>

<template>
  <label
    class="u-checkbox"
    :class="[`u-checkbox--${resolvedSize}`, { 'is-disabled': disabled, 'is-readonly': readonly }]"
  >
    <input
      :id="id"
      ref="input"
      class="u-checkbox__input"
      type="checkbox"
      :name="name"
      :value="value"
      :checked="checked"
      :disabled="disabled"
      :required="required"
      :aria-label="ariaLabel || undefined"
      :aria-readonly="readonly ? 'true' : undefined"
      @change="onChange"
    />
    <span class="u-checkbox__box" aria-hidden="true" />
    <span v-if="label || $slots.default" class="u-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.u-checkbox {
  display: inline-flex;
  align-items: center;
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
  cursor: pointer;
}

.u-checkbox.is-disabled {
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-checkbox.is-readonly {
  cursor: default;
}

.u-checkbox--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-12);
}

.u-checkbox--sm .u-checkbox__box {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-checkbox--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  font-size: var(--uilo-font-size-14);
}

.u-checkbox--lg .u-checkbox__box {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
}

.u-checkbox__input {
  position: absolute;
  width: var(--uilo-size-1);
  height: var(--uilo-size-1);
  overflow: hidden;
  clip-path: inset(50%);
}

.u-checkbox__box {
  --checkbox-mark: var(--uilo-color-action-primary-fg);

  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-xs);
  background: var(--uilo-color-bg-surface);
}

.u-checkbox__box::before {
  position: absolute;
  inset: calc(-1 * var(--uilo-space-2));
  content: '';
}

.u-checkbox:hover .u-checkbox__box {
  border-color: var(--uilo-color-border-strong);
}

.u-checkbox__input:active + .u-checkbox__box {
  border-color: var(--uilo-color-border-strong);
  background: var(--uilo-color-bg-subtle);
}

.u-checkbox__input:checked + .u-checkbox__box,
.u-checkbox__input:indeterminate + .u-checkbox__box {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
}

.u-checkbox__input:checked:hover + :where(.u-checkbox__box),
.u-checkbox__input:indeterminate:hover + :where(.u-checkbox__box) {
  border-color: var(--uilo-color-action-primary-hover);
  background: var(--uilo-color-action-primary-hover);
}

.u-checkbox__input:checked:active + :where(.u-checkbox__box),
.u-checkbox__input:indeterminate:active + :where(.u-checkbox__box) {
  border-color: var(--uilo-color-action-primary-pressed);
  background: var(--uilo-color-action-primary-pressed);
}

:where(.u-checkbox__input:checked) + .u-checkbox__box::after {
  width: var(--uilo-size-8);
  height: var(--uilo-size-4);
  border-left: var(--uilo-border-width-medium) solid var(--checkbox-mark);
  border-bottom: var(--uilo-border-width-medium) solid var(--checkbox-mark);
  content: '';
  transform: translateY(calc(-1 * var(--uilo-pixel-offset))) rotate(-45deg);
}

:where(.u-checkbox__input:indeterminate) + .u-checkbox__box::after {
  width: var(--uilo-size-8);
  height: var(--uilo-size-1-5);
  background: var(--checkbox-mark);
  content: '';
}

.u-checkbox__input:focus-visible + .u-checkbox__box {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-checkbox.is-disabled .u-checkbox__box {
  --checkbox-mark: var(--uilo-color-text-muted);

  border-color: var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
}
</style>
