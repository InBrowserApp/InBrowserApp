import type english from "./messages/en.json"

export type Messages = typeof english

export type Guest = {
  id: string
  name: string
  tableId: string | null
}

export type SeatingTable = {
  id: string
  number: number
  name: string
  capacity: number
  shape: "round" | "rectangle"
}

export type Chart = {
  title: string
  guests: Guest[]
  tables: SeatingTable[]
}

export type TableWithGuests = SeatingTable & { guests: Guest[] }

export const STORAGE_KEY = "wedding-seating-chart-maker:v1"

export const initialChart: Chart = { title: "", guests: [], tables: [] }

export function format(
  message: string,
  values: Record<string, string | number>
) {
  return message.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    String(values[key] ?? placeholder)
  )
}

export function tableName(
  table: SeatingTable,
  messages: Messages,
  formatNumber: Intl.NumberFormat
) {
  return (
    table.name ||
    format(messages.tableNumber, { number: formatNumber.format(table.number) })
  )
}

export function addGuests(chart: Chart, names: string[]): Chart {
  const guests = names.map((name) => ({
    id: crypto.randomUUID(),
    name,
    tableId: null,
  }))
  return { ...chart, guests: [...chart.guests, ...guests] }
}

export function newTable(tables: SeatingTable[]): SeatingTable {
  const number =
    tables.reduce((max, table) => Math.max(max, table.number), 0) + 1
  return {
    id: crypto.randomUUID(),
    name: "",
    number,
    capacity: 8,
    shape: "round",
  }
}

export function updateGuest(chart: Chart, guest: Guest): Chart {
  return {
    ...chart,
    guests: chart.guests.map((current) =>
      current.id === guest.id ? guest : current
    ),
  }
}

export function removeTable(chart: Chart, tableId: string): Chart {
  return {
    ...chart,
    tables: chart.tables.filter((table) => table.id !== tableId),
    guests: chart.guests.map((guest) =>
      guest.tableId === tableId ? { ...guest, tableId: null } : guest
    ),
  }
}

export function moveTable(tables: SeatingTable[], id: string, index: number) {
  const source = tables.findIndex((table) => table.id === id)
  if (source < 0 || index < 0 || index >= tables.length || index === source)
    return tables
  const result = [...tables]
  const [table] = result.splice(source, 1)
  result.splice(index, 0, table!)
  return result
}

export function withGuests(chart: Chart): TableWithGuests[] {
  const guests = new Map<string, Guest[]>()
  for (const guest of chart.guests) {
    if (guest.tableId === null) continue
    const group = guests.get(guest.tableId) ?? []
    group.push(guest)
    guests.set(guest.tableId, group)
  }
  return chart.tables.map((table) => ({
    ...table,
    guests: guests.get(table.id) ?? [],
  }))
}

export function exampleChart(): Chart {
  const namesByTable = [
    ["Avery Kim", "Luca Rossi", "Riley Chen"],
    ["Olivia Patel", "Theo García", "Emery Laurent", "Maya Wilson"],
    ["Sam Taylor", "Elena Novak"],
    ["Kai Tanaka", "Mila Berg", "Noah Haddad"],
    ["Amelia Park", "Liam Silva"],
    [],
  ]
  const tables: SeatingTable[] = namesByTable.map((_, index) => ({
    id: `sample-table-${index + 1}`,
    number: index + 1,
    name: "",
    capacity: index === 0 ? 2 : 4,
    shape: index % 3 === 0 ? "rectangle" : "round",
  }))
  const guests = tables.flatMap((table, index) =>
    (namesByTable[index] ?? []).map((name) => ({ name, tableId: table.id }))
  )
  return {
    title: "",
    tables,
    guests: [...guests, { name: "Sofia Vega", tableId: null }].map(
      (guest, index) => ({ id: `sample-guest-${index + 1}`, ...guest })
    ),
  }
}
