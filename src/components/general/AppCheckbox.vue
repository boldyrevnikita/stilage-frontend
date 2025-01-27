<script setup>
import { defineProps, defineEmits, ref } from 'vue';

const props = defineProps({
  color: {
    type: String,
    default: 'primary',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  error: {
    type: Boolean,
    default: false,
  },
  errorMessages: {
    type: [String, Array],
    default: () => [],
  },
  falseValue: {
    type: [String, Number, Boolean],
    default: false,
  },
  hint: {
    type: String,
    default: undefined,
  },
  indeterminate: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: undefined,
  },
  modelValue: {
    type: [String, Number, Boolean, Array],
    default: undefined,
  },
  trueValue: {
    type: [String, Number, Boolean],
    default: true,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  rules: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits([
  'update:modelValue',
]);

const internalValue = ref(props.modelValue);

const handleInput = (event) => {
  internalValue.value = event.target.checked;
  emit('update:modelValue', internalValue.value);
};
</script>

<template>
  <v-checkbox
    :color="color"
    :disabled="disabled"
    :error="error"
    :error-messages="errorMessages"
    :false-value="falseValue"
    :hint="hint"
    :indeterminate="indeterminate"
    :label="label"
    :model-value="internalValue"
    :true-value="trueValue"
    :readonly="readonly"
    :rules="rules"
    class="app-checkbox-component"
    @input="handleInput"
  >
    <slot />
  </v-checkbox>
</template>
