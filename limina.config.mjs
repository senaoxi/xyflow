import { defineConfig } from 'limina';

export default defineConfig({
  scope: {
    regions: {
      exclude: [
        {
          kind: 'workspace-package',
          include: ['examples/*'],
          reason:
            'Example apps are outside xyflow upstream package typechecking and carry unmaintained example diagnostics.',
        },
        {
          kind: 'workspace-package',
          include: ['packages/vue'],
          reason:
            '@xyflow/vue pins vue-tsc 3.3.x which is outside Limina current vue-tsc compatibility range.',
        },
        {
          kind: 'workspace-package',
          include: ['tests/*'],
          reason:
            'Playwright e2e harness is outside xyflow upstream package typechecking.',
        },
        {
          kind: 'workspace-package',
          include: ['tooling/*'],
          reason:
            'Shared ESLint, PostCSS, and tsconfig preset packages have no TypeScript compilation targets.',
        },
      ],
    },
    checkers: {
      'svelte-check': {
        include: ['packages/svelte/tsconfig.json'],
      },
    },
    source: {
      include: [
        '...',
        'packages/svelte/src/**/*.svelte',
        'packages/svelte/vite.config.js',
      ],
      exclude: ['...', '**/.svelte-kit/**'],
    },
  },
});
