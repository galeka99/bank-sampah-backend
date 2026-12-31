import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    pool: 'forks',
    include: ['tests/**/*.test.ts'],
    reporters: process.env.GITHUB_ACTIONS ? ['default', 'github-actions'] : ['default'],
    coverage: {
      provider: 'v8',
      include: ['app/**/*.ts'],
      exclude: [
        '**/*.d.ts',
        '**/node_modules/**',
        '**/*route.ts',
        '**/*schema.ts',
        '**/*interface.ts',
        'app/configs/**',
        'app/routes/**/*.ts',
        'app/services/**/*.ts',
        'app/middlewares/**/*.ts',
        'app/enums/**/*.ts',
        'app/exceptions/**/*.ts',
      ],
      reporter: ['text', 'json', 'html', 'lcov'],
      reportsDirectory: 'coverage',
      cleanOnRerun: true,
    },
  },
})
