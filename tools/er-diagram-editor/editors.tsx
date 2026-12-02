import { useState } from "react"
import type { PropsWithChildren } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, Trash2 } from "@workspace/ui/icons"
import type { EditorMessages } from "./messages"
import type { Column, Project, Relationship, Table } from "./model"

const selectClass =
  "h-9 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm text-foreground"

function Field({ label, children }: PropsWithChildren<{ label: string }>) {
  return (
    <label className="grid min-w-0 gap-1 text-xs font-medium text-muted-foreground [&_input]:text-foreground">
      {label}
      {children}
    </label>
  )
}

export function TableEditor({
  table,
  project,
  select,
  update,
  removeTable,
  removeColumn,
  messages: m,
}: {
  table: Table
  project: Project
  select: (id: string) => void
  update: (update: (table: Table) => Table) => void
  removeTable: () => void
  removeColumn: (id: string) => void
  messages: EditorMessages
}) {
  function updateColumn(id: string, changes: Partial<Column>) {
    update((table) => ({
      ...table,
      columns: table.columns.map((column) =>
        column.id === id ? { ...column, ...changes } : column
      ),
    }))
  }

  return (
    <div className="grid gap-3">
      <Field label={m.table}>
        <select
          className={selectClass}
          aria-label={m.table}
          value={table.id}
          onChange={(event) => select(event.target.value)}
        >
          {project.tables.map(({ id, name }) => (
            <option key={id} value={id}>
              {name || m.table}
            </option>
          ))}
        </select>
      </Field>
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <Field label={m.tableName}>
            <Input
              dir="auto"
              value={table.name}
              onChange={(event) => {
                const name = event.target.value
                update((table) => ({ ...table, name }))
              }}
            />
          </Field>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={removeTable}
          title={m.removeTable}
          aria-label={m.removeTable}
        >
          <Trash2 />
        </Button>
      </div>
      <div className="grid max-h-[360px] gap-2 overflow-auto">
        {table.columns.map((column) => (
          <div
            key={column.id}
            className="grid grid-cols-2 gap-x-2 gap-y-1 rounded-lg border bg-background p-2"
          >
            <Field label={m.columnName}>
              <Input
                dir="auto"
                className="h-8 font-mono"
                value={column.name}
                onChange={(event) =>
                  updateColumn(column.id, { name: event.target.value })
                }
              />
            </Field>
            <Field label={m.dataType}>
              <Input
                dir="auto"
                className="h-8 font-mono"
                value={column.type}
                onChange={(event) =>
                  updateColumn(column.id, { type: event.target.value })
                }
              />
            </Field>
            <div className="col-span-2 flex min-w-0 items-center gap-2 text-xs">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={column.primary}
                  className="size-4 accent-primary"
                  onChange={(event) =>
                    updateColumn(column.id, { primary: event.target.checked })
                  }
                />
                <span>{m.primaryKey}</span>
              </label>
              {project.relationships.some(({ from }) => from === column.id) && (
                <span className="rounded bg-muted px-1.5 py-0.5 text-muted-foreground">
                  {m.foreignKey}
                </span>
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="ms-auto"
                onClick={() => removeColumn(column.id)}
                aria-label={m.removeColumn}
                title={m.removeColumn}
              >
                <Trash2 />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={() =>
          update((table) => ({
            ...table,
            columns: [
              ...table.columns,
              {
                id: crypto.randomUUID(),
                name: "",
                type: "text",
                primary: false,
              },
            ],
          }))
        }
      >
        <Plus />
        {m.addColumn}
      </Button>
    </div>
  )
}

export function RelationshipEditor({
  project,
  update,
  messages: m,
}: {
  project: Project
  update: (relationships: Relationship[]) => void
  messages: EditorMessages
}) {
  const [draftFrom, setFrom] = useState("")
  const [draftTo, setTo] = useState("")
  const [cardinality, setCardinality] =
    useState<Relationship["cardinality"]>("manyToOne")
  const columns = project.tables.flatMap((table) =>
    table.columns.map((column) => ({
      id: column.id,
      name: `${table.name || m.table}.${column.name || m.columnName}`,
    }))
  )
  const names = new Map(columns.map(({ id, name }) => [id, name]))
  const from = names.has(draftFrom) ? draftFrom : ""
  const targets = columns.filter(({ id }) => id !== from)
  const to = names.has(draftTo) && draftFrom !== draftTo ? draftTo : ""
  const duplicate = project.relationships.some(
    (link) => link.from === from && link.to === to
  )
  const choices = ["manyToOne", "oneToOne"] as const

  if (columns.length < 2)
    return <p className="p-2 text-sm text-muted-foreground">{m.noColumns}</p>

  return (
    <div className="grid gap-3">
      <p className="text-xs text-muted-foreground">{m.noRelationships}</p>
      <Field label={m.from}>
        <select
          dir="ltr"
          className={selectClass}
          aria-label={m.from}
          value={from}
          onChange={(event) => setFrom(event.target.value)}
        >
          <option value="">—</option>
          {columns.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </Field>
      <Field label={m.to}>
        <select
          dir="ltr"
          className={selectClass}
          aria-label={m.to}
          value={to}
          onChange={(event) => setTo(event.target.value)}
        >
          <option value="">—</option>
          {targets.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </Field>
      <Field label={m.cardinality}>
        <select
          className={selectClass}
          aria-label={m.cardinality}
          value={cardinality}
          onChange={(event) =>
            setCardinality(
              event.target.value === "oneToOne" ? "oneToOne" : "manyToOne"
            )
          }
        >
          {choices.map((choice) => (
            <option key={choice} value={choice}>
              {m[choice]}
            </option>
          ))}
        </select>
      </Field>
      {duplicate && (
        <p role="status" className="text-xs text-muted-foreground">
          {m.duplicateRelationship}
        </p>
      )}
      <Button
        type="button"
        variant="outline"
        disabled={!from || !to || duplicate}
        onClick={() => {
          update([
            ...project.relationships,
            { id: crypto.randomUUID(), from, to, cardinality },
          ])
          setTo("")
        }}
      >
        <Plus />
        {m.addRelationship}
      </Button>
      <div className="grid max-h-64 gap-2 overflow-auto">
        {project.relationships.map((link) => (
          <div
            key={link.id}
            className="flex items-center justify-between gap-2 rounded-lg border bg-background p-2"
          >
            <div className="grid min-w-0 gap-1 text-xs">
              <p dir="ltr" className="font-mono break-all">
                {names.get(link.from)} → {names.get(link.to)}
              </p>
              <p className="text-muted-foreground">{m[link.cardinality]}</p>
            </div>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              title={m.removeRelationship}
              aria-label={m.removeRelationship}
              onClick={() =>
                update(project.relationships.filter(({ id }) => id !== link.id))
              }
            >
              <Trash2 />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
