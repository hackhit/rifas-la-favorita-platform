//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'

export default [
  ...tanstackConfig,
  {
    // Custom rules for stricter TypeScript and React
    rules: {
      // Discourage 'any' but allow in specific cases
      '@typescript-eslint/no-explicit-any': 'warn',
      
      // Enforce consistent imports
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' }
      ],
      
      // Warn on unused variables (allow underscore prefix)
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
      ],
      
      // Console logs warning (not error for dev flexibility)
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    // Ignore patterns
    ignores: [
      'dist/**',
      '.output/**',
      'node_modules/**',
      '*.gen.*',
      '.wrangler/**',
      '.tanstack/**',
    ],
  },
]

