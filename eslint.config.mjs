import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import importPlugin from 'eslint-plugin-import';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import vueParser from 'vue-eslint-parser';

export default [
  {
    files: ['src/**/*.{js,mjs,cjs,vue}'],
    languageOptions: {
      globals: globals.browser,
    },
  },
  eslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: '@babel/eslint-parser',
        requireConfigFile: false,
        babelOptions: {
          presets: ['@babel/preset-env'],
        },
        extraFileExtensions: ['.vue'],
      },
    },
  },
  {
    plugins: {
      import: importPlugin,
    },
    rules: {
      // JS
      'quote-props': ['error', 'consistent-as-needed'],
      'no-multiple-empty-lines': ['error', { max: 1 }],
      'curly': [2, 'multi'],
      'no-shadow': 'off',
      'no-console': ['warn', { allow: ['error'] }],
      'eqeqeq': ['warn', 'always'],
      'max-len': [
        'error',
        {
          code: 140,
          ignoreComments: true,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreRegExpLiterals: true,
          ignoreTemplateLiterals: true,
          ignorePattern: 'url\\(data:image',
        },
      ],
      'arrow-parens': [
        'error',
        'as-needed',
        {
          requireForBlockBody: true,
        },
      ],
      'func-names': [
        'error',
        'as-needed',
      ],
      'function-paren-newline': [
        'error',
        'consistent',
      ],
      'function-call-argument-newline': [
        'error',
        'consistent',
      ],
      // Vue
      'vue/no-v-html': 'off',
      'vue/attributes-order': 'error',
      'vue/multiline-html-element-content-newline': ['error'],
      'vue/no-async-in-computed-properties': ['error'],
      'vue/no-multi-spaces': ['error', {
        ignoreProperties: false,
      }],
      'vue/require-default-prop': 'error',
      'vue/multi-word-component-names': ['error', {
        ignores: ['index', 'default', 'error'],
      }],
      'vue/component-name-in-template-casing': ['error', 'kebab-case', {
        registeredComponentsOnly: true,
        ignores: [],
      }],
      'vue/max-attributes-per-line': ['error', {
        singleline: 3,
        multiline: 1,
      }],
      'vue/html-end-tags': ['error'],
      'vue/html-indent': ['error'],
      'vue/html-quotes': ['error', 'double'],
      'vue/html-self-closing': ['error', {
        html: {
          normal: 'always',
          void: 'never',
          component: 'always',
        },
        svg: 'always',
        math: 'always',
      }],
      'vue/html-closing-bracket-newline': [
        'error',
        {
          singleline: 'never',
          multiline: 'always',
        },
      ],
      'vue/max-len': 'off',
      // Import
      'import/order': ['error', {
        'groups': [
          'builtin',
          'external',
          'internal',
          'parent',
          'sibling',
          'index',
          'object',
          'type',
        ],
        'newlines-between': 'always',
        'alphabetize': {
          order: 'asc',
          caseInsensitive: true,
        },
      }],
      // Import extensions
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          '': 'never',
          'js': 'never',
          'ts': 'never',
          'mjs': 'never',
          'jsx': 'never',
          'vue': 'never',
        },
      ],
      // Object curly spacing
      'object-curly-spacing': ['error', 'always'],
    },
  },
  {
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/indent': ['error', 2],
      '@stylistic/linebreak-style': 'off',
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/member-delimiter-style': ['error', {
        multiline: {
          delimiter: 'comma',
          requireLast: true,
        },
        singleline: {
          delimiter: 'comma',
          requireLast: false,
        },
      }],
    },
  },
];
