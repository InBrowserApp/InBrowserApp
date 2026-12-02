import { z } from "zod"

export const MAX_POSITION = 100_000

const identifier = z.string().min(1)
const columnSchema = z.object({
  id: identifier,
  name: z.string(),
  type: z.string(),
  primary: z.boolean(),
})
const tableSchema = z.object({
  id: identifier,
  name: z.string(),
  x: z.number().min(0).max(MAX_POSITION),
  y: z.number().min(0).max(MAX_POSITION),
  columns: z.array(columnSchema),
})
const relationshipSchema = z.object({
  id: identifier,
  from: identifier,
  to: identifier,
  cardinality: z.enum(["manyToOne", "oneToOne"]),
})
const projectSchema = z
  .object({
    version: z.literal(1),
    tables: z.array(tableSchema),
    relationships: z.array(relationshipSchema),
  })
  .refine(({ tables, relationships }) => {
    const columns = tables.flatMap((table) => table.columns.map(({ id }) => id))
    const ids = [
      ...columns,
      ...tables.map(({ id }) => id),
      ...relationships.map(({ id }) => id),
    ]
    const columnIds = new Set(columns)
    const pairs = new Set(
      relationships.map(({ from, to }) => JSON.stringify([from, to]))
    )
    return (
      new Set(ids).size === ids.length &&
      pairs.size === relationships.length &&
      relationships.every(
        ({ from, to }) =>
          from !== to && columnIds.has(from) && columnIds.has(to)
      )
    )
  })

export type Project = z.infer<typeof projectSchema>
export type Table = z.infer<typeof tableSchema>
export type Column = z.infer<typeof columnSchema>
export type Relationship = z.infer<typeof relationshipSchema>

export const EMPTY_PROJECT: Project = {
  version: 1,
  tables: [],
  relationships: [],
}
export const TABLE_WIDTH = 220
export const HEADER_HEIGHT = 36
export const COLUMN_HEIGHT = 28

export function tableHeight(table: Table) {
  return HEADER_HEIGHT + Math.max(table.columns.length, 1) * COLUMN_HEIGHT
}

export function autoLayout(tables: Table[]) {
  let nextY = 34
  let rowHeight = 0
  return tables.map((table, index) => {
    const column = index % 2
    const positioned = {
      ...table,
      x: 36 + column * 330,
      y: Math.min(nextY, MAX_POSITION),
    }
    rowHeight = Math.max(rowHeight, tableHeight(table))
    if (column === 1) {
      nextY += rowHeight + 68
      rowHeight = 0
    }
    return positioned
  })
}

export function addTable(project: Project) {
  const id = crypto.randomUUID()
  let index = project.tables.length + 1
  while (project.tables.some(({ name }) => name === `table_${index}`)) index++
  const table: Table = {
    id,
    name: `table_${index}`,
    x: 36,
    y: Math.min(
      MAX_POSITION,
      34 +
        project.tables.reduce(
          (bottom, table) => Math.max(bottom, table.y + tableHeight(table)),
          0
        )
    ),
    columns: [
      { id: crypto.randomUUID(), name: "id", type: "integer", primary: true },
    ],
  }
  return { project: { ...project, tables: [...project.tables, table] }, table }
}

export function withoutColumnLinks(
  relationships: Relationship[],
  ids: string[]
) {
  const removed = new Set(ids)
  return relationships.filter(
    ({ from, to }) => !removed.has(from) && !removed.has(to)
  )
}

export function readProject(text: string) {
  return projectSchema.parse(JSON.parse(text))
}

const sample = [
  [
    "customers",
    [
      ["id", "integer"],
      ["email", "varchar(255)"],
      ["name", "varchar(120)"],
    ],
  ],
  [
    "orders",
    [
      ["id", "integer"],
      ["customer_id", "integer"],
      ["placed_at", "timestamp"],
      ["status", "varchar(24)"],
    ],
  ],
  [
    "order_items",
    [
      ["id", "integer"],
      ["order_id", "integer"],
      ["sku", "varchar(64)"],
      ["quantity", "integer"],
    ],
  ],
] as const

export const EXAMPLE_PROJECT: Project = {
  version: 1,
  tables: autoLayout(
    sample.map(([name, fields]) => ({
      id: name,
      name,
      x: 0,
      y: 0,
      columns: fields.map(([columnName, type], index) => ({
        id: `${name}.${columnName}`,
        name: columnName,
        type,
        primary: index === 0,
      })),
    }))
  ).map((table) => (table.id === "order_items" ? { ...table, x: 366 } : table)),
  relationships: [
    {
      id: "orders-customers",
      from: "orders.customer_id",
      to: "customers.id",
      cardinality: "manyToOne",
    },
    {
      id: "items-orders",
      from: "order_items.order_id",
      to: "orders.id",
      cardinality: "manyToOne",
    },
  ],
}
