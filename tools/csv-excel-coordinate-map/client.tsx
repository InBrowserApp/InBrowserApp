import { useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Download, Table2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  exportPoints,
  guessColumns,
  projectTable,
  type Table,
} from "./core/table"
import { ColumnSelect, selectStyle } from "./column-select"
import { example } from "./example"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

type Props = Readonly<{ messages: Messages; lang: string }>
type Source = { name: string; tables: Table[]; id: number; example: boolean }
type Mapping = ReturnType<typeof guessColumns>

function SheetMap({
  table,
  focus,
  reading,
  messages,
  lang,
}: Props & { table: Table; focus: boolean; reading: boolean }) {
  const [mapping, setMapping] = useState(() => guessColumns(table.headers))
  const [selected, setSelected] = useState<number>()
  const { latitude, longitude, label } = mapping
  const canPlot = latitude >= 0 && longitude >= 0 && latitude !== longitude
  const projection = useMemo(
    () => (canPlot ? projectTable(table, latitude, longitude) : undefined),
    [table, canPlot, latitude, longitude]
  )
  const labels = useMemo(() => {
    const result = new Map<number, string>()
    if (projection && label >= 0) {
      projection.sourceRows.forEach((row, index) => {
        const name = String(row[label] ?? "").trim()
        if (name) result.set(index, name)
      })
    }
    return result
  }, [projection, label])
  const point =
    selected === undefined
      ? undefined
      : projection?.features[selected]?.geometry.coordinates
  const counts = new Intl.NumberFormat(lang)
  const degrees = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 7,
    useGrouping: false,
  })

  function changeColumn(key: keyof Mapping, index: number) {
    setMapping((previous) => ({ ...previous, [key]: index }))
    setSelected(undefined)
  }

  if (table.headers.length < 2 || !table.rows.length) {
    return (
      <p className="text-sm text-muted-foreground">{messages.emptySheet}</p>
    )
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)]">
      <Card className="min-w-0">
        <CardContent className="grid gap-3">
          <ColumnSelect
            title={messages.latitude}
            placeholder={messages.chooseColumn}
            headers={table.headers}
            selected={latitude}
            onChange={(index) => changeColumn("latitude", index)}
            focus={focus}
          />
          <ColumnSelect
            title={messages.longitude}
            placeholder={messages.chooseColumn}
            headers={table.headers}
            selected={longitude}
            onChange={(index) => changeColumn("longitude", index)}
          />
          <ColumnSelect
            title={messages.labelColumn}
            placeholder={messages.noLabel}
            headers={table.headers}
            selected={label}
            onChange={(index) => changeColumn("label", index)}
          />
          <p className="text-xs text-muted-foreground">
            {messages.coordinateHint}
          </p>
        </CardContent>
      </Card>
      <div className="grid min-w-0 gap-3">
        {projection?.features.length ? (
          <OfflineMap
            messages={messages}
            features={projection.features}
            selected={selected}
            onSelect={setSelected}
            labels={labels}
          />
        ) : (
          <div
            role="status"
            className="grid min-h-32 place-items-center rounded-lg border bg-muted/25 p-5 text-center text-sm text-muted-foreground"
          >
            {projection ? messages.noValidRows : messages.chooseCoordinates}
          </div>
        )}
        {projection && (
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3">
            <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <div>
                <dt className="text-muted-foreground">{messages.points}</dt>
                <dd className="text-lg font-semibold tabular-nums">
                  {counts.format(projection.features.length)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{messages.skipped}</dt>
                <dd className="tabular-nums">
                  {counts.format(projection.skipped)}
                </dd>
              </div>
            </dl>
            <Button
              className="min-h-11 w-full sm:min-h-0 sm:w-auto"
              disabled={reading || !projection.features.length}
              onClick={() =>
                downloadBlob(
                  new Blob([JSON.stringify(exportPoints(table, projection))], {
                    type: "application/geo+json",
                  }),
                  "points.geojson"
                )
              }
            >
              <Download aria-hidden="true" />
              {messages.download}
            </Button>
            {selected !== undefined && point && (
              <p
                role="status"
                className="min-w-0 basis-full border-t pt-2 text-sm wrap-anywhere"
              >
                <span className="text-muted-foreground">
                  {messages.selected}
                </span>
                {" · "}
                {labels.has(selected) && (
                  <>
                    <bdi>{labels.get(selected)}</bdi>
                    {" · "}
                  </>
                )}
                <bdi dir="ltr">
                  {degrees.format(point[1]!)}°, {degrees.format(point[0]!)}°
                </bdi>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Workbook({
  source,
  reading,
  messages,
  lang,
}: Props & { source: Source; reading: boolean }) {
  const [sheet, setSheet] = useState(() =>
    Math.max(
      0,
      source.tables.findIndex(
        ({ headers, rows }) => headers.length >= 2 && rows.length > 0
      )
    )
  )

  return (
    <>
      {source.tables.length > 1 && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:max-w-80">
          {messages.worksheet}
          <select
            className={selectStyle}
            value={sheet}
            onChange={(event) => setSheet(Number(event.currentTarget.value))}
          >
            {source.tables.map(({ name }, index) => (
              <option key={name} value={index} dir="auto">
                {name}
              </option>
            ))}
          </select>
        </label>
      )}
      <SheetMap
        key={sheet}
        table={source.tables[sheet]!}
        focus={source.example}
        reading={reading}
        messages={messages}
        lang={lang}
      />
    </>
  )
}

export default function Client({ messages, lang }: Props) {
  const openId = useRef(0)
  const [source, setSource] = useState<Source>()
  const [reading, setReading] = useState(false)
  const [invalid, setInvalid] = useState(false)

  async function open(file: File) {
    const id = ++openId.current
    setReading(true)
    setInvalid(false)
    try {
      const [{ readTables }, bytes] = await Promise.all([
        import("./core/read-tables"),
        file.arrayBuffer(),
      ])
      if (id !== openId.current) return
      const tables = await readTables(new Uint8Array(bytes), file.name)
      if (id !== openId.current) return
      if (!tables.length) throw new Error("No worksheets")
      setSource({ name: file.name, tables, id, example: false })
    } catch {
      if (id === openId.current) setInvalid(true)
    } finally {
      if (id === openId.current) setReading(false)
    }
  }

  function loadExample() {
    setSource({
      name: example.name,
      tables: [example],
      id: ++openId.current,
      example: true,
    })
    setReading(false)
    setInvalid(false)
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".csv,.xlsx,.xls"
        formats=".csv, .xlsx, .xls"
        icon={Table2}
        labels={messages}
        example={{ label: messages.example, onClick: loadExample }}
        onFile={(file) => void open(file)}
      />
      {reading && (
        <p role="status" className="text-sm text-muted-foreground">
          {messages.reading}
        </p>
      )}
      {invalid && (
        <p role="status" className="text-sm text-destructive">
          {messages.invalid}
        </p>
      )}
      {source && (
        <Workbook
          key={source.id}
          source={source}
          reading={reading}
          messages={messages}
          lang={lang}
        />
      )}
    </div>
  )
}
