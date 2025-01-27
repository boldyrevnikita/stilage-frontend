import { defineStore } from 'pinia';

import { getToken } from '../api';

import { useMainStore } from '@/stores/';

export const useAuthStore = defineStore('session', {
  state: () => ({
    user: {
      id: null,
      name: null,
      email: null,
      organization: { id: null, name: null },
      roles: [],
      permissions: [],
    },
    exp: null,
    showPagePreLoading: true,
  }),

  getters: {
    isInfoSaved: state => Boolean(state.user.id),
  },

  actions: {
    updateUser(user) {
      this.user = user;
    },

    updateExp(exp) {
      this.exp = exp;
    },

    resetUser() {
      this.user = {
        id: null,
        name: null,
        email: null,
        organization: { id: null, name: null },
        roles: [],
        permissions: [],
      };
    },

    resetExp() {
      this.exp = null;
    },

    updateShowPagePreLoading(value) {
      this.showPagePreLoading = value;
    },

    saveSessionInfo(token) {
      const data = JSON.parse(atob(token.split('.')[1]));

      const user = {
        id: data.sub,
        name: data.name,
        email: data.email,
        organization: data.organization,
        roles: data.roles,
        permissions: data.permissions,
      };
      this.updateUser(user);
      this.updateExp(data.exp);
    },

    logout() {
      this.resetUser();
      this.resetExp();
      localStorage.removeItem('token');
    },

    async login(email, password) {
      const appStore = useMainStore();

      try {
        appStore.isAppLoading = true;
        const response =  await getToken(email, password);
        await localStorage.setItem('token', response.data.token);
        return true;

      } catch (error) {
        console.error(error);
        return null;
      } finally {
        appStore.isAppLoading = false;
      }
    },
  },
});
