<script setup>

import LoginForm from './components/LoginForm';
</script>

<template>
  <div class="login-module">
    <login-form />
  </div>
</template>

<style scoped lang="scss">
.login-module {
  display: flex;
  width: 100%;
  height: 100vh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background-image: url("@/assets/images/loginBg.jpg");
  background-position: center;
  background-size: cover;
}
</style>
