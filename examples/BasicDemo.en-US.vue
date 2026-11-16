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
