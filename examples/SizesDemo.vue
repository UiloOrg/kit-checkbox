<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const checked = ref(true);
</script>

<template>
  <div class="demo-row">
    <UCheckbox v-model="checked" size="sm" label="小尺寸" />
    <UCheckbox v-model="checked" size="md" label="默认尺寸" />
    <UCheckbox v-model="checked" size="lg" label="大尺寸" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
