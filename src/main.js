import './assets/styles/reset.scss';

import { createPinia } from 'pinia';
import { createApp } from 'vue';
import VueKonva from 'vue-konva';
import Toast from 'vue-toastification';
import 'vue-toastification/dist/index.css';
// Vuetify
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg';

import App from './App.vue';
import { AppButton, AppInput, AppCheckbox } from './components/general/';
import router from './router';

const app = createApp(App);

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
});

app.component('AppButton', AppButton);
app.component('AppCheckbox', AppCheckbox);
app.component('AppInput', AppInput);
app.use(createPinia());
app.use(vuetify);
app.use(router);
app.use(Toast);
app.use(VueKonva);

app.mount('#app');

