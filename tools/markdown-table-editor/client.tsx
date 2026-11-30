import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Columns2, Rows2, Trash2 } from "@workspace/ui/icons"
import { ImportDialog } from "./import-dialog"
import { formatTable, type Alignment, type Table } from "./core/table"
import type { Messages } from "./types"

const initialTable: Table = {
  alignments: ["default", "default"],
  header: ["", ""],
  rows: [["", ""]],
}

const alignmentOptions = {
  default: "defaultAlignment",
  left: "leftAlignment",
  center: "centerAlignment",
  right: "rightAlignment",
} as const

function replaceAt<T>(items: T[], index: number, value: T) {
  const next = [...items]
  next[index] = value
  return next
}

function removeAt<T>(items: T[], index: number) {
  return items.filter((_, position) => position !== index)
}

function DeleteButton({
  id,
  label,
  onClick,
  disabled,
}: Readonly<{
  id: string
  label: string
  onClick: () => void
  disabled?: boolean
}>) {
  return (
    <Button
      id={id}
      type="button"
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
    >
      <Trash2 aria-hidden="true" />
    </Button>
  )
}

export default function MarkdownTableEditor({
  messages,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const [table, setTable] = useState(initialTable)
  const { rows, header, alignments } = table
  const output = formatTable(table)
  const inputAlignment = alignments.map((value) =>
    value === "default" ? undefined : value
  )
  const alignmentChoices = Object.entries(alignmentOptions).map(
    ([value, label]) => (
      <option key={value} value={value}>
        {messages[label]}
      </option>
    )
  )

  function addRow() {
    setTable({ ...table, rows: [...rows, alignments.map(() => "")] })
  }

  function addColumn() {
    setTable({
      alignments: [...alignments, "default"],
      header: [...header, ""],
      rows: rows.map((row) => [...row, ""]),
    })
  }

  function deleteColumn(column: number) {
    if (alignments.length === 2) {
      document.getElementById(`${id}-header-0`)?.focus()
    } else if (column === alignments.length - 1) {
      document.getElementById(`${id}-delete-column-${column - 1}`)?.focus()
    }
    setTable({
      alignments: removeAt(alignments, column),
      header: removeAt(header, column),
      rows: rows.map((row) => removeAt(row, column)),
    })
  }

  function deleteRow(row: number) {
    if (rows.length === 1) {
      document.getElementById(`${id}-add-row`)?.focus()
    } else if (row === rows.length - 1) {
      document.getElementById(`${id}-delete-row-${row - 1}`)?.focus()
    }
    setTable({ ...table, rows: removeAt(rows, row) })
  }

  function setCell(row: number, column: number, value: string) {
    const nextRow = replaceAt(rows[row]!, column, value)
    setTable({ ...table, rows: replaceAt(rows, row, nextRow) })
  }

  return (
    <div className="grid min-w-0 gap-4">
      <Card>
        <CardHeader className="items-center">
          <CardTitle id={`${id}-grid`}>{messages.grid}</CardTitle>
          <CardAction>
            <Button
              id={`${id}-add-row`}
              type="button"
              variant="outline"
              size="sm"
              onClick={addRow}
            >
              <Rows2 data-icon="inline-start" aria-hidden="true" />
              {messages.addRow}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addColumn}
            >
              <Columns2 data-icon="inline-start" aria-hidden="true" />
              {messages.addColumn}
            </Button>
            <ImportDialog messages={messages} onImport={setTable} />
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="max-h-[60vh] overflow-auto rounded-lg border">
            <table
              aria-labelledby={`${id}-grid`}
              className="w-full border-separate border-spacing-0"
            >
              <thead className="sticky top-0 z-10 bg-muted">
                <tr>
                  {alignments.map((alignment, column) => {
                    const columnNumber = String(column + 1)
                    const headerLabel = messages.header.replace(
                      "{column}",
                      columnNumber
                    )
                    return (
                      <th
                        key={column}
                        scope="col"
                        className="min-w-28 border-e border-b p-2 align-top"
                      >
                        <div className="grid gap-2">
                          <Input
                            id={`${id}-header-${column}`}
                            type="text"
                            dir="auto"
                            aria-label={headerLabel}
                            placeholder={headerLabel}
                            value={header[column]}
                            style={{ textAlign: inputAlignment[column] }}
                            onChange={(event) =>
                              setTable({
                                ...table,
                                header: replaceAt(
                                  header,
                                  column,
                                  event.target.value
                                ),
                              })
                            }
                            className="bg-background"
                          />
                          <div className="flex items-center gap-1">
                            <select
                              aria-label={messages.alignment.replace(
                                "{column}",
                                columnNumber
                              )}
                              className="h-8 min-w-0 flex-1 rounded-lg border border-input bg-background px-1.5 text-sm font-normal"
                              value={alignment}
                              onChange={(event) =>
                                setTable({
                                  ...table,
                                  alignments: replaceAt(
                                    alignments,
                                    column,
                                    event.target.value as Alignment
                                  ),
                                })
                              }
                            >
                              {alignmentChoices}
                            </select>
                            <DeleteButton
                              id={`${id}-delete-column-${column}`}
                              disabled={alignments.length === 1}
                              label={messages.deleteColumn.replace(
                                "{column}",
                                columnNumber
                              )}
                              onClick={() => deleteColumn(column)}
                            />
                          </div>
                        </div>
                      </th>
                    )
                  })}
                  <td className="border-b" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index} className="[&:last-child>td]:border-b-0">
                    {row.map((cell, column) => (
                      <td key={column} className="border-e border-b p-2">
                        <Input
                          type="text"
                          dir="auto"
                          aria-label={messages.cell
                            .replace("{row}", String(index + 1))
                            .replace("{column}", String(column + 1))}
                          value={cell}
                          style={{ textAlign: inputAlignment[column] }}
                          onChange={(event) =>
                            setCell(index, column, event.target.value)
                          }
                        />
                      </td>
                    ))}
                    <td className="w-px border-b px-1">
                      <DeleteButton
                        id={`${id}-delete-row-${index}`}
                        label={messages.deleteRow.replace(
                          "{row}",
                          String(index + 1)
                        )}
                        onClick={() => deleteRow(index)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="items-center">
          <CardTitle>
            <label htmlFor={`${id}-output`}>{messages.output}</label>
          </CardTitle>
          <CardAction>
            <ToolCopyButton
              value={output}
              variant="default"
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
            />
          </CardAction>
        </CardHeader>
        <CardContent>
          <Textarea
            id={`${id}-output`}
            dir="ltr"
            className="[field-sizing:fixed] min-h-24 resize-y font-mono"
            wrap="off"
            rows={Math.min(12, Math.max(3, rows.length + 2))}
            readOnly
            value={output}
          />
        </CardContent>
      </Card>
    </div>
  )
}
