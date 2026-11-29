// Lets TypeScript accept `import data from './file.yml'`.
// The data is `unknown` on purpose: nothing from YAML is trusted until a Zod
// schema has checked it (see src/content/schema.ts).
declare module '*.yml' {
  const data: unknown
  export default data
}
