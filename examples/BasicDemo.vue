<script setup lang="ts">
import { ref } from 'vue';

import { UCheckbox } from '@uilo/kit-checkbox';

const accepted = ref(true);
const notified = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础复选框</h3>
      <UCheckbox v-model="accepted" label="我已阅读并同意开发者协议" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义标签</h3>
      <UCheckbox v-model="notified">接收发布与安全通知</UCheckbox>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">未选中</h3>
      <UCheckbox :model-value="false" label="未选中" />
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
