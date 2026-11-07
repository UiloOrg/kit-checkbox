# UCheckbox Checkbox

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Boolean selection control with indeterminate, label slot and disabled state.

- Category：Form
- Since：0.1.0
- Docs：[checkbox](../../../docs/en/components/checkbox.md)

## Install

```bash
pnpm add @uilo/kit-checkbox
```

Import styles：

```ts
import '@uilo/kit-checkbox/style.css';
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
    <UCheckbox :model-value="false" indeterminate label="Partially selected" />
    <UCheckbox :model-value="true" disabled label="Locked" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}
</style>
```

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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
