# UCheckbox 复选框

[English](https://github.com/UiloOrg/kit-checkbox/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

布尔选择控件，支持半选、标签插槽与禁用。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-checkbox](https://github.com/UiloOrg/kit-checkbox)
- 文档：[uilo.dev/zh-CN/components/checkbox](https://uilo.dev/zh-CN/components/checkbox)

## 安装

```bash
pnpm add @uilo/kit-checkbox
```

## 使用

```ts
import { UCheckbox } from '@uilo/kit-checkbox';
```

## 示例

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础复选框</h3>
      <UCheckbox v-model="accepted" label="我已阅读并同意开发者协议" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义内容</h3>
      <UCheckbox v-model="accepted">自定义插槽标签</UCheckbox>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">未选中</h3>
      <UCheckbox :model-value="false" label="未选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">部分选中</h3>
      <UCheckbox :model-value="false" indeterminate label="部分选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用选中</h3>
      <UCheckbox :model-value="true" disabled label="禁用已选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用未选中</h3>
      <UCheckbox :model-value="false" disabled label="禁用未选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用部分选中</h3>
      <UCheckbox :model-value="false" disabled indeterminate label="禁用部分选中" />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## API

### 属性

| 属性             | 类型      | 默认值  | 说明        |
| ---------------- | --------- | ------- | ----------- |
| `modelValue?`    | `boolean` | `false` | 选中状态。  |
| `label?`         | `string`  | `—`     | 标签文本。  |
| `indeterminate?` | `boolean` | `false` | 半选状态。  |
| `disabled?`      | `boolean` | `false` | 是否禁用。  |
| `id?`            | `string`  | `—`     | 原生 id。   |
| `name?`          | `string`  | `—`     | 原生 name。 |

### 事件

| 事件                | 参数               | 说明               |
| ------------------- | ------------------ | ------------------ |
| `update:modelValue` | `[value: boolean]` | 选中状态变化。     |
| `change`            | `[value: boolean]` | 用户操作后的状态。 |

### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 自定义标签内容。 |
