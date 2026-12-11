import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig(({ command }) => {
  const isDev = command === 'serve';
  const base = process.env.BASE_PATH || '/';

  return {
    base,
    root: '.',
    publicDir: 'public',
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: !isDev,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: {
        polyfill: true,
      },
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
        },
        output: {
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const name = assetInfo.name ?? 'asset';
            const info = name.split('.');
            const ext = info[info.length - 1] || 'bin';
            if (/\.(png|jpe?g|gif|svg|webp|avif)$/.test(name)) {
              return `assets/images/[name]-[hash].${ext}`;
            }
            if (/\.css$/.test(name)) {
              return `assets/[name]-[hash].${ext}`;
            }
            return `assets/[name]-[hash].${ext}`;
          },
        },
      },
    },
    server: {
      port: 3000,
      open: true,
      host: true,
    },
    preview: {
      port: 4173,
      host: true,
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    css: {
      devSourcemap: true,
    },
    esbuild: {
      target: 'es2022',
      treeShaking: true,
      legalComments: 'none',
    },
  };
});