/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Scrollable result tables need keyboard access. */
import { useLayoutEffect, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { X } from "@workspace/ui/icons"
import type { Field, Messages, Rows } from "./types"

const head =
  "sticky top-0 z-10 border-b bg-muted px-3 py-2 text-start font-medium whitespace-nowrap"

export function DataTable({
  fields,
  rows,
  start,
  number,
  messages: m,
}: {
  fields: Field[]
  rows: Rows
  start: number
  number: Intl.NumberFormat
  messages: Messages
}) {
  const [selected, setSelected] = useState<{ name: string; text: string }>()
  const lastCell = useRef<HTMLButtonElement | null>(null)
  const scroller = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0
    setSelected(undefined)
  }, [start])
  return (
    <>
      <div
        ref={scroller}
        className="min-h-0 flex-1 overflow-auto overscroll-contain"
        tabIndex={0}
        role="region"
        aria-label={m.data}
      >
        <table dir="ltr" className="w-full text-sm">
          <thead>
            <tr>
              <th className={head} scope="col">
                #
              </th>
              {fields.map((field, index) => (
                <th key={index} className={head} scope="col">
                  <bdi className="block max-w-72 truncate" title={field.name}>
                    {field.name}
                  </bdi>
                  <span
                    className="block max-w-72 truncate font-mono text-xs font-normal text-muted-foreground"
                    title={field.type}
                  >
                    {field.type}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b hover:bg-muted/40">
                <th
                  scope="row"
                  className="px-3 py-2 text-end font-normal text-muted-foreground tabular-nums"
                >
                  {number.format(start + index + 1)}
                </th>
                {row.map((value, col) => {
                  const name = fields[col]!.name
                  const text = value ?? m.null
                  return (
                    <td key={col} className="p-0">
                      <button
                        type="button"
                        dir="auto"
                        className="block w-full max-w-72 min-w-24 truncate px-3 py-2 text-start font-mono text-xs tabular-nums hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-[null=true]:text-muted-foreground data-[null=true]:italic"
                        data-null={value === null || undefined}
                        aria-label={
                          name
                            ? `${name}: ${text.slice(0, 120)}`
                            : text.slice(0, 120)
                        }
                        onClick={(event) => {
                          lastCell.current = event.currentTarget
                          setSelected({ name, text })
                        }}
                      >
                        {text || "\u00a0"}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <section
          aria-label={m.cellDetails}
          className="max-h-36 shrink-0 overflow-auto border-t bg-muted/30 px-3 py-2"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-medium">
            <span>
              {m.cellDetails}
              {selected.name && (
                <>
                  {" "}
                  · <bdi>{selected.name}</bdi>
                </>
              )}
            </span>
            <DocumentIconButton
              label={m.closeDetails}
              onClick={() => {
                setSelected(undefined)
                lastCell.current?.focus({ preventScroll: true })
              }}
            >
              <X aria-hidden="true" />
            </DocumentIconButton>
          </div>
          <pre
            className="mt-1 text-xs wrap-anywhere whitespace-pre-wrap"
            dir="auto"
          >
            {selected.text}
          </pre>
        </section>
      )}
    </>
  )
}

function schemaRows(fields: Field[], key = "", depth = 0) {
  return fields.flatMap(
    (field, index): (Field & { key: string; depth: number })[] => {
      const path = `${key}/${index}`
      return [
        { ...field, key: path, depth },
        ...schemaRows(field.children, path, depth + 1),
      ]
    }
  )
}

export function SchemaTable({
  fields,
  messages: m,
}: {
  fields: Field[]
  messages: Messages
}) {
  return (
    <div
      className="min-h-0 flex-1 overflow-auto overscroll-contain"
      tabIndex={0}
      role="region"
      aria-label={m.schema}
    >
      <table className="w-full text-sm">
        <thead>
          <tr>
            {[m.field, m.type, m.nullable].map((label) => (
              <th key={label} scope="col" className={head}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {schemaRows(fields).map((field) => (
            <tr key={field.key} className="border-b hover:bg-muted/40">
              <th
                scope="row"
                className="py-2 pe-3 text-start font-mono font-normal whitespace-nowrap"
                style={{ paddingInlineStart: 12 + field.depth * 16 }}
              >
                <bdi>{field.name}</bdi>
              </th>
              <td className="px-3 py-2 font-mono whitespace-nowrap">
                <bdi>{field.type}</bdi>
              </td>
              <td className="px-3 py-2">{field.nullable ? m.yes : m.no}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
