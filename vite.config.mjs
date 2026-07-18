import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkg = require('./package.json');

export default defineConfig({
  plugins: [vue()],
  define: {
    VERSION: JSON.stringify(pkg.version),
  },
  resolve: {
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
  publicDir: 'static',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  server: {
    port: 8080,
  },
  preview: {
    port: 8080,
  },
});
