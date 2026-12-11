/* ==========================================================================
   Vitest Configuration
   ========================================================================== */

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/unit/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage',
      exclude: [
        'node_modules/',
        'tests/',
        'scripts/',
        '*.config.*',
        'src/main.ts',
        'src/utils/icons.ts',
      ],
    },
  },
});