# UCheckbox Checkbox

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Boolean selection control with indeterminate, label slot and disabled state.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-checkbox](https://github.com/UiloOrg/kit-checkbox)

## Install

```bash
pnpm add @uilo/kit-checkbox
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
</script>

<template>
  <div class="demo">
    <UCheckbox v-model="accepted" label="I have read and agree to the developer agreement" />
    <UCheckbox v-model="accepted">Custom slot label</UCheckbox>
    <UCheckbox :model-value="false" label="Unchecked" />
    <UCheckbox :model-value="false" indeterminate label="Partially selected" />
    <UCheckbox :model-value="true" disabled label="Disabled checked" />
    <UCheckbox :model-value="false" disabled label="Disabled unchecked" />
    <UCheckbox :model-value="false" disabled indeterminate label="Disabled partial" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop             | Type      | Default | Description                      |
| ---------------- | --------- | ------- | -------------------------------- |
| `modelValue?`    | `boolean` | `false` | Checked state.                   |
| `label?`         | `string`  | `—`     | Label text.                      |
| `indeterminate?` | `boolean` | `false` | Indeterminate state.             |
| `disabled?`      | `boolean` | `false` | Whether interaction is disabled. |
| `id?`            | `string`  | `—`     | Native id.                       |
| `name?`          | `string`  | `—`     | Native name.                     |

### Events

| Event               | Payload            | Description                             |
| ------------------- | ------------------ | --------------------------------------- |
| `update:modelValue` | `[value: boolean]` | Emitted when the checked state changes. |
| `change`            | `[value: boolean]` | State after user interaction.           |

### Slots

| Slot      | Description           |
| --------- | --------------------- |
| `default` | Custom label content. |
