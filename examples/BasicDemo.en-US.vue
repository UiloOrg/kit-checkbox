<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Checkbox</h3>
      <UCheckbox v-model="accepted" label="I have read and agree to the developer agreement" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Checkbox 2</h3>
      <UCheckbox v-model="accepted">Custom slot label</UCheckbox>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Unchecked</h3>
      <UCheckbox :model-value="false" label="Unchecked" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Partial</h3>
      <UCheckbox :model-value="false" indeterminate label="Partially selected" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UCheckbox :model-value="true" disabled label="Disabled checked" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled 2</h3>
      <UCheckbox :model-value="false" disabled label="Disabled unchecked" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Partial 2</h3>
      <UCheckbox :model-value="false" disabled indeterminate label="Disabled partial" />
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
