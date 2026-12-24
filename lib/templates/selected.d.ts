// Only Next's bundler selects the implementation. A tsconfig path to default.ts overrides that selection in webpack.
declare module '@sketchfront/template' {
  const selected: import('@/lib/templates/types').Template;
  export default selected;
}
