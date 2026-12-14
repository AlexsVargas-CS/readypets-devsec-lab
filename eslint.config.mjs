// ESLint config: TypeScript recommended rules plus the secure coding rules we enforce by lint.
import tseslint from 'typescript-eslint';

export default tseslint.config({
  files: ['src/**/*.ts'],
  extends: [tseslint.configs.recommended],
  rules: {
    eqeqeq: 'error', // SC-5: strict equality, no type-coercion surprises in auth and status checks
    'no-console': 'error', // SC-4: logs go through the redacting logger, never console
    'no-eval': 'error',
    '@typescript-eslint/no-explicit-any': 'error',
  },
});
