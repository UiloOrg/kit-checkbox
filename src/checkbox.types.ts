/** 复选框属性。 */
export interface Props {
  /**
   * 选中状态。
   * @default false
   */
  modelValue?: boolean;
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
