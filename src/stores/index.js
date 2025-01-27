import { defineStore } from 'pinia';

export const useMainStore = defineStore('main', {
  state: () => {
    return {
      isAppLoading: false,
      isAsideOpen: false,
    };
  },
});
