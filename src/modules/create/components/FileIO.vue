<script setup>
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

import { useMainStore } from '@/stores/index';

const mainStore = useMainStore();
const { isAppLoading } = storeToRefs(mainStore);

const file = ref(null);
</script>

<template>
  <section class="file-io-component">
    <div class="input-container">
      <v-file-input
        v-model="file"
        label="Выберете файл"
        counter
        accept=".dxf"
        show-size
        color="primary"
        variant="outlined"
        class="file-input"
        bg-color="#28282a"
        :loading="isAppLoading"
        :disabled="isAppLoading"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
.file-io-component {
  display: flex;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .input-container {
    width: 100%;
    max-width: 400px;
    height: 60px;
    margin-top: -200px;
  }

  :deep(.v-field__input, .v-counter) {
    color: $white;
  }

  :deep(.v-counter) {
    color: $white;
  }

  :deep(.v-icon__svg) {
    color: $white;
  }

  :deep(.v-label.v-field-label) {
    color: $white;
  }
}
</style>
