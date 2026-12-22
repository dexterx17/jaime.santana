import { defineConfig } from 'vite';

// base relativo ('./') para que el artefacto funcione en la raíz del dominio
// o montado bajo una subruta como /e/<run-id>/ sin recompilar.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: 'index.html',
        cv: 'cv.html',
      },
    },
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
});
