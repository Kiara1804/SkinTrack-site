// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app/wrappers';

export default defineConfig(() => {
  return {
    boot: ['fonts', 'reveal'],
    css: ['app.scss'],
    extras: ['material-icons'],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20',
      },
      typescript: { strict: true, vueShim: true },
      // GitHub Pages sert le site sous /SkinTrack/ (nom du dépôt, sensible à la casse)
      publicPath:
        process.env.PUBLIC_PATH ??
        (process.env.NODE_ENV === 'production' ? '/SkinTrack-site/' : '/'),
      vueRouterMode: 'hash',
      vitePlugins: [
        [
          'vite-plugin-checker',
          {
            vueTsc: true,
            eslint: {
              lintCommand: 'eslint -c ./eslint.config.js "./src*/**/*.{ts,js,mjs,cjs,vue}"',
              useFlatConfig: true,
            },
          },
          { server: false },
        ],
      ],
    },

    devServer: { port: 5022, open: false },

    framework: {
      config: {
        dark: false,
        brand: {
          primary: '#0a3d42',
          secondary: '#2a9d8f',
          accent: '#c88259',
          dark: '#0a3d42',
          positive: '#1f8a5b',
          negative: '#dc2626',
          warning: '#d97706',
          info: '#2a9d8f',
        },
      },
      plugins: ['Notify'],
    },

    animations: [],
  };
});
