import { CsvRowError } from "@workspace/record-csv"
import type { Layout } from "@workspace/label-sheets"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Table2, Upload } from "@workspace/ui/icons"
import { useMemo, useRef, useState } from "react"
import type { ReactNode } from "react"

import { makeLabels } from "./core/codes"
import type { CodeType } from "./core/codes"
import { readLabelsCsv, sample, sampleCsv } from "./core/csv"
import { fill } from "./messages"
import type { Controls } from "./messages"
import { Preview } from "./sheet"

function SelectField({
  label,
  value,
  children,
  onChange,
}: {
  label: string
  value: string | number
  children: ReactNode
  onChange: (value: string) => void
}) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium">
      {label}
      <select
        className="h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-sm font-normal focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
      >
        {children}
      </select>
    </label>
  )
}

export default function LabelMaker({
  lang,
  messages,
}: {
  lang: string
  messages: Controls
}) {
  const input = useRef<HTMLInputElement>(null)
  const [csv, setCsv] = useState(sample)
  const [filename, setFilename] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [dataColumn, setDataColumn] = useState(0)
  const [textColumn, setTextColumn] = useState(1)
  const [format, setFormat] = useState<CodeType>("CODE128")
  const [layout, setLayout] = useState<Layout>(lang === "en" ? "letter" : "a4")
  const [page, setPage] = useState(0)
  const number = useMemo(() => new Intl.NumberFormat(lang).format, [lang])
  const { labels, problems } = useMemo(
    () => makeLabels(csv.rows, dataColumn, textColumn, format, layout),
    [csv.rows, dataColumn, textColumn, format, layout]
  )

  function useSample() {
    setCsv(sample)
    setFilename("")
    setError("")
    setDataColumn(0)
    setTextColumn(1)
    setPage(0)
  }

  async function importFile(file: File) {
    setLoading(true)
    setError("")
    try {
      const source = new TextDecoder("utf-8", { fatal: true }).decode(
        await file.arrayBuffer()
      )
      const next = readLabelsCsv(source)
      if (!next.rows.length) {
        setError(messages.emptyCsv)
        return
      }

      const headers = next.headers.map((header) =>
        header.toLowerCase().replace(/[\s_-]+/g, "")
      )
      const code = headers.findIndex((header) =>
        /^(sku|variantsku|barcode|code|assetid|ticketnumber|ticketid|id|url|条码|条形码|條碼|资产编号|資產編號|票号|票號)$/.test(
          header
        )
      )
      const caption = headers.findIndex((header) =>
        /^(name|product|productname|title|label|description|名称|名稱|品名)$/.test(
          header
        )
      )
      const dataIndex = Math.max(0, code)
      setCsv(next)
      setFilename(file.name)
      setDataColumn(dataIndex)
      setTextColumn(caption === dataIndex ? -1 : caption)
      setPage(0)
    } catch (cause) {
      setError(
        cause instanceof CsvRowError
          ? fill(messages.csvError, { row: number(cause.row) })
          : messages.fileError
      )
    } finally {
      setLoading(false)
    }
  }

  const columns = csv.headers.map((header, index) => {
    const position = fill(messages.unnamedColumn, { column: number(index + 1) })
    const duplicate =
      csv.headers.indexOf(header) !== csv.headers.lastIndexOf(header)
    return (
      <option key={index} value={index}>
        {header && !duplicate
          ? header
          : [header, position].filter(Boolean).join(" · ")}
      </option>
    )
  })

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(17rem,1fr)_minmax(0,1.6fr)] lg:gap-6">
      <div className="grid min-w-0 gap-4">
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <h2 className="text-base font-semibold">{messages.importTitle}</h2>
          <input
            hidden
            ref={input}
            type="file"
            accept=".csv,.tsv,text/csv,text/tab-separated-values"
            aria-label={messages.chooseFile}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void importFile(file)
            }}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={() => input.current?.click()}
            >
              <Upload data-icon="inline-start" />
              {messages.chooseFile}
            </Button>
            {filename && (
              <Button
                type="button"
                variant="ghost"
                disabled={loading}
                onClick={useSample}
              >
                {messages.useSample}
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{messages.importHint}</p>
          <div
            className="flex min-w-0 items-center gap-2 rounded-lg bg-muted/55 px-3 py-2"
            role="status"
          >
            <Table2
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div
                className="truncate text-sm font-medium"
                title={filename || undefined}
              >
                {filename ? <bdi>{filename}</bdi> : messages.sampleName}
              </div>
              <div className="text-xs text-muted-foreground">
                {fill(messages.records, { count: number(csv.rows.length) })}
              </div>
            </div>
            <Button
              asChild
              variant="ghost"
              size="icon"
              title={messages.downloadSample}
            >
              <a
                href={`data:text/csv;charset=utf-8,${encodeURIComponent(sampleCsv)}`}
                download="sample-labels.csv"
                aria-label={messages.downloadSample}
              >
                <Download />
              </a>
            </Button>
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </section>

        <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <h2 className="text-base font-semibold">{messages.mappingTitle}</h2>
          <SelectField
            label={messages.format}
            value={format}
            onChange={(value) => {
              setFormat(value as CodeType)
              setPage(0)
            }}
          >
            <option value="CODE128">Code 128</option>
            <option value="QR">{messages.qrOption}</option>
          </SelectField>
          <SelectField
            label={messages.dataColumn}
            value={dataColumn}
            onChange={(value) => {
              setDataColumn(Number(value))
              setPage(0)
            }}
          >
            {columns}
          </SelectField>
          <SelectField
            label={messages.textColumn}
            value={textColumn}
            onChange={(value) => {
              setTextColumn(Number(value))
              setPage(0)
            }}
          >
            <option value={-1}>{messages.noText}</option>
            {columns}
          </SelectField>
          {labels[0] && (
            <dl className="grid min-w-0 gap-1 rounded-lg bg-muted/55 px-3 py-2 text-sm">
              <dt className="text-xs text-muted-foreground">
                {messages.firstLabel}
              </dt>
              <dd className="truncate font-mono" title={labels[0].value}>
                <bdi>{labels[0].value}</bdi>
              </dd>
              {labels[0].caption && (
                <dd
                  className="truncate text-muted-foreground"
                  title={labels[0].caption}
                >
                  <bdi>{labels[0].caption}</bdi>
                </dd>
              )}
            </dl>
          )}
          <SelectField
            label={messages.layout}
            value={layout}
            onChange={(value) => {
              setLayout(value as Layout)
              setPage(0)
            }}
          >
            <option value="letter">{messages.letter}</option>
            <option value="a4">{messages.a4}</option>
          </SelectField>
          {problems.length > 0 && (
            <details
              open
              className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm"
            >
              <summary className="cursor-pointer font-medium">
                {fill(messages.skipped, { count: number(problems.length) })}
              </summary>
              <ul className="mt-2 grid max-h-36 gap-1 overflow-y-auto text-muted-foreground">
                {problems.map(({ row, reason }) => (
                  <li key={row}>
                    {fill(messages[reason], { row: number(row) })}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      </div>
      <Preview
        {...{ layout, format, labels, page, setPage, messages, number }}
      />
    </div>
  )
}
