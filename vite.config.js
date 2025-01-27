import path from 'path';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import eslintPlugin from 'vite-plugin-eslint';
import svgLoader from 'vite-svg-loader';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(),
    svgLoader(),
    eslintPlugin({
      include: ['src/**/*.js', 'src/**/*.vue'],
      failOnError: true, // Останавливает сборку, если есть ошибки ESLint
      failOnWarning: false, // Не останавливает сборку, если есть предупреждения ESLint
    })],
  server: {
    port: 8080,
  },
  resolve: {
    alias: {
      // eslint-disable-next-line no-undef
      '@': path.resolve(__dirname, 'src'),
    },
    extensions: ['.js', '.ts', '.vue'],
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "@/assets/styles/main.scss" as *;',
      },
    },
  },
});
