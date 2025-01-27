<script setup>
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useRouter } from 'vue-router';

import { useMainStore } from '@/stores/';

const router = useRouter();
const mainStore = useMainStore();
const { isAsideOpen } = storeToRefs(mainStore);

const title = computed(() => {
  const pageName = router.currentRoute.value.name;
  if (pageName === 'create')
    return 'Создание задачи';
  if (pageName === 'reports')
    return 'Отчеты';
  return '';
});
</script>

<template>
  <header class="header-component" :class="[{ '_open': isAsideOpen }]">
    <h2 class="title">
      {{ title }}
    </h2>
  </header>
</template>

<style scoped lang="scss">
.header-component {
  display: flex;
  height: 80px;
  align-items: center;
  padding-left: 76px;
  border-bottom: 2px solid $gray-5;
  transition: all .3s ease-in-out;

  &._open {
    padding-left: 266px;
  }

  .title {
    color: $white;
  }
}

@media screen and (max-width: $desktop-m) {
  .header-component {
    &._open {
      padding-left: 76px;
    }
  }
}

</style>
