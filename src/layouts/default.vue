<script setup>
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { RouterView, useRouter } from 'vue-router';

import { AsidePanel, HeaderBlock } from '@/components/common/';
import { useMainStore } from '@/stores';

const mainStore = useMainStore();
const router = useRouter();
const { isAsideOpen } = storeToRefs(mainStore);

const isShowAside = computed(()=>router.currentRoute.value.name !=='login');
</script>

<template>
  <div class="app">
    <aside-panel v-if="isShowAside" />
    <header-block v-if="isShowAside" />
    <main class="pages" :class="[{ '_open': isAsideOpen }, {'_margin': !isShowAside}]">
      <router-view />
    </main>
  </div>
</template>

<style scoped lang="scss">
.app {
  height: 100%;

  .pages {
    height: 100%;
    margin-left: 76px;
    transition: all .3s ease-in-out;

    &._open {
      margin-left: 266px;
    }

    &._margin {
      margin-left: 0;
    }
  }
}

@media screen and (max-width: $desktop-m) {
  .app {
    .pages {
      margin-left: 76px;

      &._open {
        margin-left: 76px;
      }
    }
  }
}
</style>
