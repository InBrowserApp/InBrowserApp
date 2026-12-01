import { JSON_SCHEMA, load } from "js-yaml"

export type Data = Record<string, unknown>
export type Operation = {
  key: string
  name: string
  method: string
  path: string
  data: Data
  webhook: boolean
  pathData: Data
}
export type Schema = { key: string; name: string; value: unknown }
export type ApiDocument = {
  root: Data
  title: string
  version: string
  description: string
  operations: Operation[]
  schemas: Schema[]
  unresolvedPaths: string[]
}

const methods = [
  "get",
  "post",
  "put",
  "patch",
  "delete",
  "head",
  "options",
  "trace",
]

export function object(value: unknown): Data {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Data)
    : {}
}

export function text(value: unknown) {
  return typeof value === "string" ? value : ""
}

export function parseDocument(
  source: string
):
  | { document: ApiDocument }
  | { error: "invalidSyntax" | "invalidDocument" | "unsupportedVersion" } {
  let root: Data
  try {
    root = object(load(source, { schema: JSON_SCHEMA }))
  } catch {
    return { error: "invalidSyntax" }
  }

  if (!/^3\.[01]\.\d+(?:[-+].*)?$/.test(text(root.openapi))) {
    return { error: "unsupportedVersion" }
  }

  const info = object(root.info)
  const title = text(info.title).trim()
  const version = text(info.version)
  if (!title || !version) return { error: "invalidDocument" }

  const unresolvedPaths: string[] = []
  const operations = [
    ...readOperations(root, root.paths, false, unresolvedPaths),
    ...readOperations(root, root.webhooks, true, unresolvedPaths),
  ]

  const schemas = Object.entries(object(object(root.components).schemas)).map(
    ([name, value]) => ({ key: schemaReference(name), name, value })
  )

  return {
    document: {
      root,
      title,
      version,
      description: text(info.description),
      operations,
      schemas,
      unresolvedPaths,
    },
  }
}

function readOperations(
  root: Data,
  paths: unknown,
  webhook: boolean,
  unresolved: string[]
) {
  return Object.entries(object(paths)).flatMap(([path, value]) => {
    if (!webhook && !path.startsWith("/")) return []
    const resolved = object(dereference(root, value))
    const { $ref: reference, ...inline } = object(value)
    if (text(reference) && resolved.$ref) unresolved.push(text(reference))
    const pathData = { ...resolved, ...inline }
    return methods.flatMap((method) => {
      const value = pathData[method]
      if (!value || typeof value !== "object" || Array.isArray(value)) return []
      const data = object(value)
      const label = method.toUpperCase()
      return [
        {
          key: `${webhook ? "webhook:" : ""}${label} ${path}`,
          method: label,
          path,
          webhook,
          name: text(data.summary) || text(data.operationId),
          data,
          pathData,
        },
      ]
    })
  })
}

function schemaReference(name: string) {
  return `#/components/schemas/${name.replaceAll("~", "~0").replaceAll("/", "~1")}`
}

export function localPointer(reference: string) {
  if (reference === "#") return reference
  if (!reference.startsWith("#")) return undefined
  try {
    const pointer = decodeURIComponent(reference)
    return pointer.startsWith("#/") ? pointer : undefined
  } catch {
    return undefined
  }
}

export function resolvePointer(root: Data, reference: string): unknown {
  const pointer = localPointer(reference)
  if (!pointer) return undefined
  if (pointer === "#") return root
  let value: unknown = root

  for (const token of pointer.slice(2).split("/")) {
    const key = token.replaceAll("~1", "/").replaceAll("~0", "~")
    if (
      value === null ||
      typeof value !== "object" ||
      !Object.hasOwn(value, key)
    ) {
      return undefined
    }
    value = (value as Data)[key]
  }

  return value
}

export function dereference(root: Data, value: unknown): unknown {
  const seen = new Set<string>()
  const annotations: Data = {}
  let current = value
  let reference = text(object(current).$ref)
  while (reference && !seen.has(reference)) {
    seen.add(reference)
    const target = resolvePointer(root, reference)
    if (target === undefined) break
    if (text(root.openapi).startsWith("3.1.")) {
      const { description, summary } = object(current)
      if (typeof description === "string")
        annotations.description ??= description
      if (typeof summary === "string") annotations.summary ??= summary
    }
    current = target
    reference = text(object(current).$ref)
  }
  if (Object.keys(annotations).length && !reference) {
    return { ...object(current), ...annotations }
  }
  return current
}

export function parametersFor(root: Data, operation: Operation) {
  const parameters = new Map<string, Data>()
  const inherited = operation.pathData.parameters
  const own = operation.data.parameters
  const values = [
    ...(Array.isArray(inherited) ? inherited : []),
    ...(Array.isArray(own) ? own : []),
  ]

  for (const value of values) {
    const parameter = object(dereference(root, value))
    const key =
      text(parameter.$ref) || `${text(parameter.in)}:${text(parameter.name)}`
    parameters.set(key, parameter)
  }

  return [...parameters.values()]
}
