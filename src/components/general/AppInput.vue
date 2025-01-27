<script setup>
import { defineProps, defineEmits, ref } from 'vue';

const props = defineProps({
  color: {
    type: String,
    default: undefined,
  },
  clearable: {
    type: Boolean,
    default: false,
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
  hint: {
    type: String,
    default: undefined,
  },
  label: {
    type: String,
    default: undefined,
  },
  loading: {
    type: [String, Boolean],
    default: false,
  },
  modelValue: {
    type: [String, Number, Array],
    default: undefined,
  },
  placeholder: {
    type: String,
    default: undefined,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  rules: {
    type: Array,
    default: () => [],
  },
  theme: {
    type: String,
    default: 'dark',
  },
  type: {
    type: String,
    default:'text',
  },
  variant: {
    type: String,
    default: undefined,
    validator: value => ['outlined', 'plain', 'underlined', 'filled', 'solo', 'solo-inverted', 'solo-filled'].includes(value),
  },
});

const emit = defineEmits([
  'click:append',
  'click:appendInner',
  'click:clear',
  'click:control',
  'click:prepend',
  'click:prependInner',
  'mousedown:control',
  'update:focused',
  'update:modelValue',
]);

const internalValue = ref(props.modelValue);

const handleAppendIconClick = (event) => {
  emit('click:append', event);
};

const handleAppendInnerIconClick = (event) => {
  emit('click:appendInner', event);
};

const handleClearIconClick = (event) => {
  emit('click:clear', event);
};

const handleControlClick = (event) => {
  emit('click:control', event);
};

const handlePrependIconClick = (event) => {
  emit('click:prepend', event);
};

const handlePrependInnerIconClick = (event) => {
  emit('click:prependInner', event);
};

const handleMouseDownControl = (event) => {
  emit('mousedown:control', event);
};

const handleFocus = () => {
  emit('update:focused', true);
};

const handleBlur = () => {
  emit('update:focused', false);
};

const handleInput = (event) => {
  internalValue.value = event.target.value;
  emit('update:modelValue', event.target.value);
};
</script>

<template>
  <v-text-field
    :color="color"
    :disabled="disabled"
    :error="error"
    :error-messages="errorMessages"
    :hint="hint"
    :label="label"
    :loading="loading"
    :model-value="internalValue"
    :placeholder="placeholder"
    :readonly="readonly"
    :rules="rules"
    :theme="theme"
    :variant="variant"
    :clearable="clearable"
    :type="type"
    class="app-input-component"
    @click:append="handleAppendIconClick"
    @click:append-inner="handleAppendInnerIconClick"
    @click:clear="handleClearIconClick"
    @click:control="handleControlClick"
    @click:prepend="handlePrependIconClick"
    @click:prepend-inner="handlePrependInnerIconClick"
    @mousedown:control="handleMouseDownControl"
    @focus="handleFocus"
    @blur="handleBlur"
    @input="handleInput"
  >
    <slot name="default" />
    <template v-if="$slots['append-inner']" #append-inner>
      <slot name="append-inner" />
    </template>
    <template v-if="$slots['prepend']" #prepend>
      <slot name="prepend" />
    </template>
    <template v-if="$slots['prepend-inner']" #prepend-inner>
      <slot name="prepend-inner" />
    </template>
  </v-text-field>
</template>

<style scoped lang="scss">
.app-input-component {
  width: 100%;
}
</style>
