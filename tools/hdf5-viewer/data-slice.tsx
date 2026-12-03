/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Scrollable datasets need keyboard access. */
import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { COLUMNS, ROWS } from "./types"
import type { Coordinates, Messages, Slice } from "./types"
import type { Reader } from "./reader"

const header =
  "sticky top-0 z-10 border-b bg-muted px-3 py-2 text-start font-medium whitespace-nowrap"
const grid = "min-h-24 flex-1 overflow-auto overscroll-contain md:min-h-0"

export function DataSlice({
  path,
  shape,
  reader,
  lang,
  messages: m,
}: {
  path: string
  shape: number[]
  reader: Reader
  lang: string
  messages: Messages
}) {
  const rowAxis = Math.max(0, shape.length - 2)
  const leadingAxes = shape.slice(0, rowAxis)
  const [coordinates, setCoordinates] = useState<Coordinates>({
    indices: Array<number>(rowAxis).fill(0),
    row: 0,
    column: 0,
  })
  const [slice, setSlice] = useState<Slice | "error" | "loading">("loading")

  useEffect(() => {
    let live = true
    void reader
      .slice(path, coordinates)
      .then((result) => {
        if (live) setSlice(result)
      })
      .catch(() => {
        if (live) setSlice("error")
      })
    return () => {
      live = false
    }
  }, [coordinates, path, reader])

  function read(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setSlice("loading")
    setCoordinates({
      indices: leadingAxes.map((_, axis) => Number(fields.get(`axis-${axis}`))),
      row: Number(fields.get("row")),
      column: Number(fields.get("column")),
    })
  }

  const number = new Intl.NumberFormat(lang)
  const rowExtent = shape[rowAxis] ?? 1
  const columnExtent = shape.length > 1 ? shape.at(-1)! : 1
  const fields = leadingAxes.map((extent, axis) => ({
    label: m.axisIndex.replace("{axis}", number.format(axis)),
    name: `axis-${axis}`,
    extent,
  }))
  if (rowExtent > ROWS)
    fields.push({ label: m.rowStart, name: "row", extent: rowExtent })
  if (columnExtent > COLUMNS)
    fields.push({ label: m.columnStart, name: "column", extent: columnExtent })

  return (
    <>
      {fields.length > 0 && (
        <form
          onSubmit={read}
          className="flex max-h-32 shrink-0 flex-wrap items-end gap-2 overflow-auto border-b px-3 py-2"
        >
          {fields.map(({ label, name, extent }) => (
            <label key={name} className="grid w-max max-w-full gap-1 text-xs">
              <span>{label}</span>
              <Input
                type="number"
                name={name}
                min={0}
                max={extent - 1}
                step={1}
                defaultValue={0}
                required
                className="w-24 max-w-full"
              />
            </label>
          ))}
          <Button size="sm" type="submit" disabled={slice === "loading"}>
            {m.applySlice}
          </Button>
        </form>
      )}
      {slice === "loading" ? (
        <p role="status" className="flex items-center gap-2 p-4 text-sm">
          <Spinner aria-hidden="true" />
          {m.reading}
        </p>
      ) : slice === "error" ? (
        <Alert variant="destructive">
          <AlertDescription>{m.readError}</AlertDescription>
        </Alert>
      ) : slice.rows.length ? (
        <div
          className={grid}
          dir="ltr"
          role="region"
          tabIndex={0}
          aria-label={m.data}
        >
          <table dir="ltr" className="w-full text-sm">
            <thead>
              <tr>
                {shape.length > 0 && (
                  <th scope="col" className={header}>
                    #
                  </th>
                )}
                {Array.from({ length: slice.rows[0]!.length }, (_, column) => (
                  <th key={column} scope="col" className={header}>
                    <bdi>
                      {slice.fields?.[column] ??
                        (shape.length > 1
                          ? number.format(slice.startColumn + column)
                          : m.value)}
                    </bdi>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slice.rows.map((row, index) => (
                <tr key={index} className="border-b hover:bg-muted/40">
                  {shape.length > 0 && (
                    <th
                      className="px-3 py-2 text-start font-normal text-muted-foreground tabular-nums"
                      scope="row"
                    >
                      {number.format(slice.startRow + index)}
                    </th>
                  )}
                  {row.map((value, col) => (
                    <td
                      key={col}
                      dir="auto"
                      className="min-w-20 px-3 py-2 font-mono text-xs wrap-anywhere whitespace-pre-wrap"
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="p-4 text-sm text-muted-foreground">{m.empty}</p>
      )}
    </>
  )
}
