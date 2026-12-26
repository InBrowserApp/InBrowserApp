import { useId, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Download, Table2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { columns, pointTypes, type PointRow, type PointType } from "./columns"
import { example, exampleName } from "./example"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }
type Selection = "all" | PointType
type Result = PointRow[] | "invalid" | "empty" | "large"

const limit = 10
function preview(value: string | number | undefined) {
  return typeof value === "string" && value.length > 200
    ? value.slice(0, 200) + "…"
    : value
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [name, setName] = useState("")
  const [selection, setSelection] = useState<Selection>("all")
  const [result, setResult] = useState<Result>()
  const token = useRef(0)
  const id = useId()
  const points = Array.isArray(result) ? result : undefined
  const rows = useMemo(
    () =>
      selection === "all"
        ? points
        : points?.filter((point) => point.type === selection),
    [points, selection]
  )
  const groups = useMemo(
    () => new Set(points?.map(({ type }) => type)),
    [points]
  )
  const number = new Intl.NumberFormat(lang)

  async function open(file?: File) {
    const current = ++token.current
    setName(file?.name ?? exampleName)
    setSelection("all")
    setResult(undefined)
    let converter: typeof import("./convert") | undefined
    try {
      converter = await import("./convert")
      const xml = file
        ? await converter.readDocument(file, 8 * 1024 ** 2)
        : example
      if (current !== token.current) return
      const points = converter.readPoints(xml)
      setResult(points.length ? points : "empty")
    } catch (error) {
      if (current === token.current)
        setResult(
          converter && error instanceof converter.KmlLimitError
            ? "large"
            : "invalid"
        )
    }
  }

  return (
    <section data-tool="kml-to-csv-converter" className="grid min-w-0 gap-4">
      <FileDropPicker
        name={name}
        accept=".kml,.kmz,application/vnd.google-earth.kml+xml,application/vnd.google-earth.kmz"
        formats="KML · KMZ"
        icon={Table2}
        labels={m}
        example={{ label: m.example, onClick: () => void open() }}
        onFile={(file) => void open(file)}
      />
      {name && result === undefined && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" /> {m.reading}
        </p>
      )}
      {typeof result === "string" && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{m[result]}</AlertDescription>
        </Alert>
      )}
      {rows && (
        <>
          <div className="flex min-w-0 flex-wrap items-end justify-between gap-4 rounded-lg border bg-card p-4">
            {groups.size > 1 && (
              <label className="grid w-full gap-1.5 text-sm font-medium sm:w-auto">
                {m.pointType}
                <select
                  value={selection}
                  onChange={(event) =>
                    setSelection(event.currentTarget.value as Selection)
                  }
                  className="min-h-11 min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9 sm:min-w-40"
                >
                  <option value="all">{m.all}</option>
                  {pointTypes
                    .filter((type) => groups.has(type))
                    .map((type) => (
                      <option key={type} value={type}>
                        {m[type]}
                      </option>
                    ))}
                </select>
              </label>
            )}
            <dl className="grid gap-1 text-sm">
              <dt className="text-muted-foreground">{m.points}</dt>
              <dd aria-live="polite" className="font-medium tabular-nums">
                {number.format(rows.length)}
              </dd>
            </dl>
            <Button
              className="min-h-11 w-full sm:min-h-0 sm:w-auto"
              onClick={async () => {
                const { pointsToCsv } = await import("./convert")
                const stem = name.replace(/\.km[zl]$/i, "") || "points"
                const suffix = selection === "all" ? "" : `-${selection}`
                downloadBlob(
                  new Blob(["\uFEFF", pointsToCsv(rows)], {
                    type: "text/csv;charset=utf-8",
                  }),
                  `${stem}${suffix}.csv`
                )
              }}
            >
              <Download aria-hidden="true" /> {m.download}
            </Button>
          </div>
          <div className="grid min-w-0 gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-semibold" id={id}>
                {m.preview}
              </h2>
              {rows.length > limit && (
                <p className="text-sm text-muted-foreground">
                  {m.previewCount
                    .replace("{shown}", number.format(limit))
                    .replace("{total}", number.format(rows.length))}
                </p>
              )}
            </div>
            <div
              role="region"
              aria-labelledby={id}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in the table.
              tabIndex={0}
              className="min-w-0 overflow-x-auto rounded-lg border bg-card focus-visible:ring-2 focus-visible:ring-ring"
            >
              <table className="w-full text-sm" aria-labelledby={id}>
                <TableHeader>
                  <TableRow>
                    {columns.map((key) => (
                      <TableHead className="text-start" scope="col" key={key}>
                        {m[key]}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.slice(0, limit).map((point, index) => (
                    <TableRow key={index}>
                      {columns.map((key) => (
                        <TableCell
                          key={key}
                          className={
                            key === "name" || key === "folder" || key === "time"
                              ? "max-w-48 min-w-24 wrap-anywhere whitespace-normal"
                              : "tabular-nums"
                          }
                        >
                          {key === "type" ? (
                            m[point.type]
                          ) : (
                            <bdi
                              dir={
                                key === "name" || key === "folder"
                                  ? "auto"
                                  : "ltr"
                              }
                            >
                              {preview(point[key])}
                            </bdi>
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
