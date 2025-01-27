<script setup>
import { defineProps, defineEmits } from 'vue';

defineProps({
  color: {
    type: String,
    default: 'primary',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: [Boolean, String, Array, Object, Function],
    default: false,
  },
  loading: {
    type: [String, Boolean],
    default: false,
  },
  size: {
    type: [String, Number],
    default: 'default',
  },
  variant: {
    type: String,
    default: 'elevated',
    validator: value => ['text', 'flat', 'elevated', 'tonal', 'outlined', 'plain'].includes(value),
  },
  width: {
    type: [String, Number],
    default: undefined,
  },
});

const emit = defineEmits(['click']);

const clickHandler = () => {
  emit('click');
};
</script>

<template>
  <v-btn
    :color="color"
    :disabled="disabled"
    :icon="icon"
    :loading="loading"
    :size="size"
    :variant="variant"
    :width="width"
    class="app-button-component"
    @click="clickHandler"
  >
    <slot />
  </v-btn>
</template>

<style scoped lang="scss">
.app-button-component {
  width: 100%;
}
</style>
