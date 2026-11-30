<script setup lang="ts">
import { UCheckbox } from '@uilo/kit-checkbox';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">部分选中</h3>
      <UCheckbox :model-value="false" indeterminate label="部分选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用选中</h3>
      <UCheckbox :model-value="true" disabled label="禁用已选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用部分选中</h3>
      <UCheckbox :model-value="false" disabled indeterminate label="禁用部分选中" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <UCheckbox :model-value="true" readonly label="只读已选中" />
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
