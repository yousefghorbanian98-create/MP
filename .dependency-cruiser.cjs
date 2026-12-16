/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'Circular dependencies hide initialization order bugs.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'ui-not-to-db',
      severity: 'error',
      comment: 'UI components must not reach into the data layer directly.',
      from: { path: '^src/(pages|components)' },
      to: { path: '^src/(db|api/db)' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '\\.(test|spec)\\.(ts|tsx)$' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'mp-app/studio/tsconfig.json' },
  },
};
