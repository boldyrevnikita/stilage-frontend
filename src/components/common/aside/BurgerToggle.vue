<script setup>

const props = defineProps({
  isBurgerActive: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits((['update:is-burger-active']));

const toggle = () => {
  emit('update:is-burger-active', !props.isBurgerActive);
};

</script>

<template>
  <div
    class="burger-toggle-component"
    :class="{ active: isBurgerActive }"
    @click.prevent.stop="toggle"
  >
    <slot>
      <button
        type="button"
        class="burger-button"
        title="Menu"
      >
        <span class="hidden">Toggle menu</span>
        <span v-for="spanNum in 3" :key="spanNum" :class="`burger-bar burger-bar--${spanNum}`" />
      </button>
    </slot>
  </div>
</template>

<style scoped lang="scss">
.burger-toggle-component {
  .hidden {
    visibility: hidden;
  }

  button {
    cursor: pointer;
  }

  button:focus {
    outline: 0;
  }

  .burger-button {
    position: relative;
    z-index: 999;
    display: block;
    width: 32px;
    height: 30px;
    border: 0;
    border-radius: 0;
    background-color: transparent;
    pointer-events: all;
    transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
  }

  .burger-bar {
    position: absolute;
    top: 50%;
    right: 6px;
    left: 6px;
    width: auto;
    height: 2px;
    margin-top: -1px;
    background-color: $white;
    transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),
    opacity 0.3s cubic-bezier(0.165, 0.84, 0.44, 1),
    background-color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
  }

  .burger-bar--1 {
    transform: translateY(-6px);
  }

  .burger-bar--2 {
    transform-origin: 100% 50%;
  }

  .burger-button:hover .burger-bar--2 {
    transform: scaleX(1);
  }

  .no-touchevents .burger-bar--2:hover {
    transform: scaleX(1);
  }

  .burger-bar--3 {
    transform: translateY(6px);
  }

  &.active .burger-button {
    transform: rotate(-180deg);
  }

  &.active .burger-bar {
    background-color: $white;
  }

  &.active .burger-bar--1 {
    transform: rotate(45deg);
  }

  &.active .burger-bar--2 {
    opacity: 0;
  }

  &.active .burger-bar--3 {
    transform: rotate(-45deg);
  }
}
</style>
