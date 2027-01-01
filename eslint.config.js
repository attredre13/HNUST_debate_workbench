import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'coverage/**',
      '.agents/teamwork/**',
      'data/workspace/**',
      'tests/e2e/**',
      'public/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}', 'mcp/**/*.ts', 'scripts/**/*.ts'],
    plugins: {
      boundaries,
    },
    settings: {
      'boundaries/include': ['src/**/*', 'mcp/**/*', 'scripts/**/*'],
      'boundaries/elements': [
        { type: 'shared', pattern: 'src/shared/*' },
        { type: 'domain', pattern: 'src/domain/**/*' },
        { type: 'core', pattern: 'src/core/**/*' },
        {
          type: 'module',
          pattern: 'src/modules/([^/]+)/**/*',
          capture: ['moduleName'],
        },
        {
          type: 'proposal',
          pattern: 'src/proposals/([^/]+)/**/*',
          capture: ['proposalName'],
        },
        { type: 'app', pattern: ['src/app/**/*', 'src/main.tsx'] },
        { type: 'mcp', pattern: 'mcp/**/*' },
        { type: 'scripts', pattern: 'scripts/**/*' },
      ],
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            // L0 shared: only external packages or shared itself
            {
              from: { element: { type: 'shared' } },
              allow: [
                { to: { origin: 'external' } },
                { to: { element: { type: 'shared' } } },
              ],
            },
            // L1 domain: zero React/DOM, only shared/domain/external
            {
              from: { element: { type: 'domain' } },
              allow: [
                { to: { origin: 'external' } },
                { to: { element: { types: ['shared', 'domain'] } } },
              ],
            },
            // L2 core: may use shared, domain, core, external
            {
              from: { element: { type: 'core' } },
              allow: [
                { to: { origin: 'external' } },
                { to: { element: { types: ['shared', 'domain', 'core'] } } },
              ],
            },
            // L3 modules: may use shared, domain, core, own module ONLY (NO sibling modules!)
            {
              from: { element: { type: 'module' } },
              allow: [
                { to: { origin: 'external' } },
                { to: { element: { types: ['shared', 'domain', 'core'] } } },
                {
                  to: {
                    element: {
                      type: 'module',
                      captured: { moduleName: '{{ from.element.captured.moduleName }}' },
                    },
                  },
                },
              ],
            },
            // L4 proposals: may use shared, domain, core, module, own proposal
            {
              from: { element: { type: 'proposal' } },
              allow: [
                { to: { origin: 'external' } },
                { to: { element: { types: ['shared', 'domain', 'core', 'module'] } } },
                {
                  to: {
                    element: {
                      type: 'proposal',
                      captured: { proposalName: '{{ from.element.captured.proposalName }}' },
                    },
                  },
                },
              ],
            },
            // L5 app: may compose all lower layers
            {
              from: { element: { type: 'app' } },
              allow: [
                { to: { origin: 'external' } },
                {
                  to: {
                    element: {
                      types: ['shared', 'domain', 'core', 'module', 'proposal', 'app'],
                    },
                  },
                },
              ],
            },
            // MCP & scripts: dual-runtime reuse of shared, domain, core
            {
              from: { element: { types: ['mcp', 'scripts'] } },
              allow: [
                { to: { origin: 'external' } },
                { to: { origin: 'core' } },
                { to: { element: { types: ['shared', 'domain', 'core', 'mcp', 'scripts'] } } },
              ],
            },
          ],
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          paths: [],
        },
      ],
    },
  },
  // Extra dual-runtime safety: forbid React/DOM imports in L1 domain and L2 kb-engine
  {
    files: ['src/domain/**/*.{ts,tsx}', 'src/core/kb-engine/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react', message: 'L1 domain 与 L2 kb-engine 必须保持双运行时兼容，严禁引入 React。' },
            { name: 'react-dom', message: 'L1 domain 与 L2 kb-engine 必须保持双运行时兼容，严禁引入 React DOM。' },
          ],
        },
      ],
    },
  },
);
