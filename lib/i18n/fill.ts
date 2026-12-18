// Destination: lib/i18n/fill.ts
/** Replace {n}, {v}, … in a dictionary string. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => (k in values ? String(values[k]) : `{${k}}`));
}
