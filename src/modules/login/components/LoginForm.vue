<script setup>
import { storeToRefs } from 'pinia';
import { ref, watchEffect } from 'vue';
import { useRouter } from 'vue-router';

import { useAuthStore } from '../store/auth';

import { useMainStore } from '@/stores/';

const store = useMainStore();
const authStore = useAuthStore();
const router = useRouter();

const { isAppLoading } = storeToRefs(store);

const email = ref('');
const password = ref('');
const emailError = ref('');
const passwordError = ref('');
const disabled = ref(true);

const inputEmail = (value) => {
  email.value = value;
  emailError.value = '';
};

const inputPassword = (value) => {
  password.value = value;
  passwordError.value = '';
};

const validate = () => {
  let isValid = true;

  if (!email.value)
    emailError.value = 'Email обязателен';

  if (!password.value) {
    passwordError.value = 'Пароль обязателен';
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.value)) {
    emailError.value = 'Неверный формат email';
    isValid = false;
  }

  return isValid;

};

const submit = async () => {
  if (!validate())
    return;

  const result = await authStore.login(email.value, password.value);
  if (result)
    await router.push('/');

};

watchEffect(() => {
  disabled.value = !(email.value && password.value);
});
</script>

<template>
  <v-form class="login-form-component">
    <h1 class="title">
      KIFATO
    </h1>
    <app-input
      label="Email"
      color="primary"
      variant="solo"
      type="email"
      :disabled="isAppLoading"
      :error-messages="emailError"
      @update:model-value="inputEmail"
    />
    <app-input
      label="Пароль"
      color="primary"
      variant="solo"
      :error-messages="passwordError"
      type="password"
      :disabled="isAppLoading"
      @update:model-value="inputPassword"
    />
    <app-button
      size="x-large"
      :disabled="disabled || isAppLoading"
      :loading="isAppLoading"
      @click="submit"
    >
      Login
    </app-button>
  </v-form>
</template>

<style scoped lang="scss">
.login-form-component {
  display: flex;
  width: 100%;
  max-width: 480px;
  flex-direction: column;
  padding: 20px;
  border-radius: 8px;
  background-color: #222222;
  -webkit-box-shadow: 0 20px 40px 0 rgb(3, 10, 13);
  -moz-box-shadow: 0 20px 40px 0 rgb(3, 10, 13);
  box-shadow: 0 20px 40px 0 rgb(3, 10, 13);

  .title {
    color: #bcd4ea;
    font-size: 52px;
    text-align: center;
  }

  :deep(.v-label) {
    color: $white;
  }
}
</style>
