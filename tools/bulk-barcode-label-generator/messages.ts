import type english from "./messages/en.json"

export type Controls = typeof english

/** Substitute each token once, without interpreting values as more tokens. */
export function fill(template: string, values: Record<string, string>) {
  return template.replace(
    /\{(\w+)\}/g,
    (token, key: string) => values[key] ?? token
  )
}
