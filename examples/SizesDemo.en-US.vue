<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const checked = ref(true);
</script>

<template>
  <div class="demo-row">
    <UCheckbox v-model="checked" size="sm" label="Small" />
    <UCheckbox v-model="checked" size="md" label="Default" />
    <UCheckbox v-model="checked" size="lg" label="Large" />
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
