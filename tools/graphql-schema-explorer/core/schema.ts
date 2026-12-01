import {
  buildClientSchema,
  buildASTSchema,
  getNamedType,
  isEnumType,
  isInputObjectType,
  isInterfaceType,
  isIntrospectionType,
  isObjectType,
  isSpecifiedDirective,
  isTypeSystemDefinitionNode,
  isTypeSystemExtensionNode,
  parse,
  isUnionType,
  print,
  type GraphQLArgument,
  type GraphQLInputField,
  type GraphQLNamedType,
  type GraphQLSchema,
  type GraphQLType,
  type IntrospectionQuery,
} from "graphql"

type Kind =
  | "object"
  | "interface"
  | "input"
  | "union"
  | "enum"
  | "scalar"
  | "directive"
type RootKind = "query" | "mutation" | "subscription"

export type Member = {
  name: string
  description?: string | null
  deprecated?: string | null
  type?: { signature: string; target: string }
  defaultValue?: string
  args?: Member[]
}

export type Entry = {
  name: string
  kind: Kind
  description?: string | null
  members?: Member[]
  implements?: string[]
  possibleTypes?: string[]
  locations?: readonly string[]
  repeatable?: boolean
  annotation?: string
}

export type SchemaIndex = {
  description?: string | null
  roots: { kind: RootKind; name: string }[]
  entries: Entry[]
  byName: ReadonlyMap<string, Entry>
}

type JsonRecord = Record<string, unknown>

function record(value: unknown): JsonRecord | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : undefined
}

function introspection(source: string) {
  const value = record(JSON.parse(source))
  const data = record(value?.data) ?? value
  const schema = record(data?.__schema)
  if (!Array.isArray(schema?.types) || schema.types.length === 0) {
    throw new Error("Expected __schema.types or data.__schema.types.")
  }
  return buildClientSchema(data as unknown as IntrospectionQuery)
}

function typeLink(type: GraphQLType) {
  return { signature: String(type), target: getNamedType(type).name }
}

function inputMember(input: GraphQLArgument | GraphQLInputField): Member {
  const literal = input.default?.literal
  return {
    name: input.name,
    description: input.description,
    deprecated: input.deprecationReason,
    type: typeLink(input.type),
    defaultValue: literal ? print(literal) : undefined,
  }
}

function namedEntry(type: GraphQLNamedType, schema: GraphQLSchema): Entry {
  const common = { name: type.name, description: type.description }
  if (isObjectType(type) || isInterfaceType(type)) {
    return {
      ...common,
      kind: isObjectType(type) ? "object" : "interface",
      members: Object.values(type.getFields()).map((field) => ({
        name: field.name,
        description: field.description,
        deprecated: field.deprecationReason,
        type: typeLink(field.type),
        args: field.args.map(inputMember),
      })),
      implements: type.getInterfaces().map(({ name }) => name),
      possibleTypes: isInterfaceType(type)
        ? schema.getPossibleTypes(type).map(({ name }) => name)
        : [],
    }
  }
  if (isInputObjectType(type)) {
    return {
      ...common,
      kind: "input",
      annotation: type.isOneOf ? "@oneOf" : undefined,
      members: Object.values(type.getFields()).map(inputMember),
    }
  }
  if (isUnionType(type)) {
    return {
      ...common,
      kind: "union",
      possibleTypes: type.getTypes().map(({ name }) => name),
    }
  }
  if (isEnumType(type)) {
    return {
      ...common,
      kind: "enum",
      members: type
        .getValues()
        .map(({ name, description, deprecationReason }) => ({
          name,
          description,
          deprecated: deprecationReason,
        })),
    }
  }
  return {
    ...common,
    kind: "scalar",
    annotation: type.specifiedByURL
      ? `@specifiedBy(url: ${JSON.stringify(type.specifiedByURL)})`
      : undefined,
  }
}

function indexSchema(schema: GraphQLSchema): SchemaIndex {
  const rootTypes = [
    ["query", schema.getQueryType()],
    ["mutation", schema.getMutationType()],
    ["subscription", schema.getSubscriptionType()],
  ] as const
  if (rootTypes.some(([, type]) => type && !isObjectType(type))) {
    throw new Error("Root operation types must be objects.")
  }
  const roots = rootTypes.flatMap(([kind, type]) =>
    type ? [{ kind, name: type.name }] : []
  )
  const types = Object.values(schema.getTypeMap())
    .filter((type) => !isIntrospectionType(type))
    .map((type) => namedEntry(type, schema))
  const directives = schema
    .getDirectives()
    .filter((directive) => !isSpecifiedDirective(directive))
    .map((directive): Entry => ({
      name: `@${directive.name}`,
      kind: "directive",
      description: directive.description,
      members: directive.args.map(inputMember),
      locations: directive.locations,
      repeatable: directive.isRepeatable,
    }))

  const entries = [...types, ...directives].sort((left, right) =>
    left.name.localeCompare(right.name, "en")
  )
  return {
    description: schema.description,
    roots,
    entries,
    byName: new Map(entries.map((entry) => [entry.name, entry])),
  }
}

function definition(source: string) {
  const document = parse(source)
  if (
    !document.definitions.some(
      (node) =>
        isTypeSystemDefinitionNode(node) || isTypeSystemExtensionNode(node)
    )
  ) {
    throw new Error("Expected GraphQL type definitions.")
  }
  return buildASTSchema(document)
}

export function readSchema(
  input: string
):
  | { schema: SchemaIndex }
  | { error: "invalidSDL" | "invalidJSON"; detail: string } {
  const source = input.trim()
  const json = source.startsWith("{") || source.startsWith("[")
  try {
    return {
      schema: indexSchema(json ? introspection(source) : definition(source)),
    }
  } catch (reason) {
    return {
      error: json ? "invalidJSON" : "invalidSDL",
      detail: String(reason),
    }
  }
}

export function schemaMatches(entry: Entry, words: string[]) {
  const members = entry.members ?? []
  const names = [
    entry.name,
    ...members.flatMap(({ name, args }) => [
      name,
      ...(args ?? []).map((arg) => arg.name),
    ]),
  ]
    .join(" ")
    .toLowerCase()
  return words.every((word) => names.includes(word))
}
