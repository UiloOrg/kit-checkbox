<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
const notified = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic checkbox</h3>
      <UCheckbox v-model="accepted" label="I have read and agree to the developer agreement" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Custom label</h3>
      <UCheckbox v-model="notified">Receive release and security notifications</UCheckbox>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Unchecked</h3>
      <UCheckbox :model-value="false" label="Unchecked" />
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
