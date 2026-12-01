/** YAML files import as plain data. `readContent` checks their shape. */
declare module '*.yaml' {
  const data: unknown;
  export default data;
}
