<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Indeterminate</h3>
      <UCheckbox :model-value="false" indeterminate label="Partially selected" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled checked</h3>
      <UCheckbox :model-value="true" disabled label="Disabled checked" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled indeterminate</h3>
      <UCheckbox :model-value="false" disabled indeterminate label="Disabled partial" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <UCheckbox :model-value="true" readonly label="Readonly checked" />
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
