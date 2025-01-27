<script setup>
import { mdiLogout, mdiDrawing, mdiTextBox } from '@mdi/js';
import { storeToRefs } from 'pinia';
import { onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';

import BurgerToggle from './BurgerToggle';

import { useAuthStore } from '@/modules/login/store/';
import { useMainStore } from '@/stores/';

const store = useMainStore();
const authStore = useAuthStore();
const router = useRouter();
const { isAppLoading } = storeToRefs(store);

const isCloseSidebar = ref(true);
const navItems = ref([
  { to: '/', icon: mdiDrawing, text: 'Создание задачи' },
  { to: '/reports', icon: mdiTextBox, text: 'Отчеты' },
]);

const toggleMenu = () => {
  isCloseSidebar.value = !isCloseSidebar.value;
  store.isAsideOpen = !isCloseSidebar.value;
};

const updateSidebarState = () => {
  isCloseSidebar.value = window.innerWidth < 1280;
  store.isAsideOpen = !isCloseSidebar.value;
};

const logout = async () => {
  await authStore.logout();
  await router.push('/login');
};

const clickOnSmallScreenOrOutside = () => {
  if (window.innerWidth < 1280) {
    isCloseSidebar.value = true;
    store.isAsideOpen = false;
  }
};

onMounted(() => {
  window.addEventListener('resize', updateSidebarState);
  updateSidebarState();
});

onUnmounted(() => {
  window.removeEventListener('resize', updateSidebarState);
});
</script>

<template>
  <aside
    v-click-outside="clickOnSmallScreenOrOutside"
    class="aside-panel-component"
    :class="[{ '_close': isCloseSidebar }]"
  >
    <burger-toggle
      class="burger-menu"
      :is-burger-active="!isCloseSidebar"
      @update:is-burger-active="toggleMenu"
    />
    <nav class="navigation">
      <div class="logo-container" :class="[{ '_close': isCloseSidebar }]">
        <span class="logo" :class="[{ '_close': isCloseSidebar }]">
          K
        </span>
      </div>
      <ul v-if="navItems.length" class="nav-list" :class="{ '_close': isCloseSidebar }">
        <li
          v-for="(item, index) in navItems"
          :key="index"
          class="nav-item"
          :class="{ '_close': isCloseSidebar }"
          @click="clickOnSmallScreenOrOutside"
        >
          <router-link
            :to="item.to"
            class="nav-link"
            :class="[{ '_close': isCloseSidebar },
                     {'_loading': isAppLoading}]"
          >
            <v-icon :icon="item.icon" class="nav-icon" :size="24" />
            <span class="text">{{ item.text }}</span>
          </router-link>
        </li>
      </ul>
    </nav>

    <div class="logout-container" role="button" @click="logout">
      <span class="text">Выйти</span>
      <v-icon :icon="mdiLogout" class="logout-icon" :size="24" />
    </div>
  </aside>
</template>

<style scoped lang="scss">
.aside-panel-component {
  position: fixed;
  z-index: 10;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  width: 100%;
  max-width: 240px;
  height: 100vh;
  flex-direction: column;
  justify-content: space-between;
  padding: 80px 0 20px;
  border-right: 2px solid $gray-5;
  background-color: $gray-2;
  transition: all .3s ease-in-out;

  &._close {
    max-width: 60px;
    padding: 80px 0 16px;
  }

  .burger-menu {
    position: absolute;
    top: 12px;
    right: 12px;
    display: none;
  }

  .nav-list {
    display: flex;
    width: 100%;
    flex-direction: column;
    gap: 4px;
    transition: all .3s ease-in-out;

    &._close {
      gap: 12px;
    }
  }

  .navigation {
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 32px;
  }

  .logo-container {
    display: flex;
    width: 100px;
    height: 100px;
    align-items: center;
    justify-content: center;
    border: 6px solid $gray-5;
    border-radius: 50%;
    cursor: pointer;
    transition: all .3s ease-in-out;

    &:hover._close {
      transform: scale(1.05);
    }

    &._close {
      width: 40px;
      height: 40px;
      border: 3px solid $gray-5;
    }
  }

  .nav-item {
    overflow: hidden;
    width: 100%;
  }

  .nav-link {
    display: flex;
    align-items: flex-start;
    padding: 4px 20px;
    gap: 12px;
    transition: all .3s ease-in-out;

    &:hover {
      background-color: $gray;
    }

    &._loading {
      pointer-events: none;
    }

    &._close {
      padding: 4px 16px;
      background-color: transparent;
      gap: 20px;
    }
  }

  .nav-link:hover .nav-icon {
    transform: scale(1.1);
  }

  .nav-icon {
    color: $white;
    transition: all .3s ease-in-out;
  }

  .logo {
    margin-top: 6px;
    color: $gray-5;
    font-size: 60px;
    font-weight: 700;
    transition: all .3s ease-in-out;

    &._close {
      margin-top: 4px;
      font-size: 32px;
      font-weight: 500;
    }
  }

  .text {
    color: $white;
    font-size: 16px;
    font-weight: 500;
    white-space: nowrap;
  }

  .logout-container {
    display: flex;
    overflow: hidden;
    width: 100%;
    height: 60px;
    align-items: center;
    justify-content: flex-end;
    padding: 16px;
    cursor: pointer;
    gap: 20px;
  }

  .logout-container:hover .logout-icon {
    transform: scale(1.1);
  }

  .logout-icon {
    color: $red;
    transition: all .3s ease-in-out;
  }
}

@media screen and (max-width: $desktop-m) {
  .aside-panel-component {
    &:after {
      position: fixed;
      z-index: 1;
      top: 0;
      right: 0;
      bottom: 0;
      left: 240px;
      background-color: rgba($black-2, .95);
      content: '';
      pointer-events: none;
      transition: all .3s ease-in-out;
    }

    &._close {
      &:after {
        left: 0;
        background-color: transparent;
        pointer-events: none;
      }
    }

    .burger-menu {
      display: block;
    }
  }
}
</style>
