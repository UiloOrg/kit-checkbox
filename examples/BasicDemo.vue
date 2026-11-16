<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
</script>

<template>
  <div class="demo">
    <UCheckbox v-model="accepted" label="我已阅读并同意开发者协议" />
    <UCheckbox v-model="accepted">自定义插槽标签</UCheckbox>
    <UCheckbox :model-value="false" indeterminate label="部分选中" />
    <UCheckbox :model-value="true" disabled label="不可修改" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}
</style>
