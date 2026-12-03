import { useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Download, Merge } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { chooseColumns, joinTables, type View } from "./core/join"
import { example } from "./example"
import { CsvInput, selectClass, useInput } from "./input"
import type { Messages } from "./types"

const statuses = ["matched", "firstOnly", "secondOnly"] as const
const previewLimit = 30
const downloadNames: Record<View, string> = {
  all: "joined.csv",
  matched: "joined-matched.csv",
  firstOnly: "joined-first-only.csv",
  secondOnly: "joined-second-only.csv",
}
type Joined = ReturnType<typeof joinTables>
type Props = { messages: Messages; lang: string }

function Preview({ result, messages: m, lang }: Props & { result: Joined }) {
  const [view, setView] = useState<View>("all")
  const number = new Intl.NumberFormat(lang)
  const rows = []
  for (const row of result.rows(view)) {
    rows.push(row)
    if (rows.length === previewLimit) break
  }

  function download() {
    const data = Array.from(result.rows(view), ({ status, cells }) => [
      m[status],
      ...cells,
    ])
    const csv = writeCsv(result.headers, data)
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      downloadNames[view]
    )
  }

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle role="status">{m.result}</CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-3">
        <dl className="grid grid-cols-3 gap-2">
          {statuses.map((status) => (
            <div
              className="min-w-0 rounded-md border bg-muted/25 px-2 py-2 sm:px-3"
              key={status}
            >
              <dt className="text-xs wrap-anywhere text-muted-foreground">
                {m[status]}
              </dt>
              <dd className="text-lg font-semibold tabular-nums">
                {number.format(result.counts[status])}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label={m.status}
            className={`${selectClass} sm:max-w-xs`}
            value={view}
            onChange={(event) => setView(event.currentTarget.value as View)}
          >
            {(["all", ...statuses] as const).map((item) => (
              <option key={item} value={item}>
                {m[item]}
              </option>
            ))}
          </select>
          {result.counts[view] > 0 && (
            <Button
              className="min-h-11 w-full sm:min-h-0 sm:w-auto"
              onClick={download}
            >
              <Download aria-hidden="true" /> {m.download}
            </Button>
          )}
        </div>
        {rows.length ? (
          <div
            className="min-w-0 overflow-x-auto rounded-md border"
            role="region"
            aria-label={m.result}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Provide keyboard scroll for wide CSV data.
            tabIndex={0}
          >
            <table className="w-full text-start text-sm">
              <thead className="bg-muted/50">
                <tr>
                  {result.headers.map((header) => (
                    <th
                      key={header}
                      className="px-3 py-2 text-start font-medium"
                      scope="col"
                    >
                      <bdi>{header}</bdi>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ status, cells }, index) => (
                  <tr key={index} className="border-t align-top">
                    <td className="min-w-24 px-3 py-2 text-muted-foreground">
                      {m[status]}
                    </td>
                    {cells.map((cell, column) => (
                      <td
                        key={column}
                        className="max-w-72 min-w-12 px-2 py-2 wrap-anywhere whitespace-pre-wrap sm:min-w-16 sm:px-3"
                      >
                        {cell ? (
                          <bdi>{cell}</bdi>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {m.noRows}
          </p>
        )}
        {result.counts[view] > previewLimit && (
          <p className="text-sm text-muted-foreground">
            {m.preview.replace("{count}", number.format(previewLimit))}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export default function Client({ messages: m, lang }: Props) {
  const [result, setResult] = useState<Joined>()
  const first = useInput(() => setResult(undefined))
  const second = useInput(() => setResult(undefined))
  const left = first.source?.table
  const right = second.source?.table
  const [leftKey, rightKey] =
    left && right
      ? chooseColumns(left, right, first.key, second.key)
      : [first.key ?? -1, second.key ?? -1]
  const canJoin =
    left &&
    right &&
    leftKey >= 0 &&
    rightKey >= 0 &&
    first.status !== "reading" &&
    second.status !== "reading"

  function join() {
    if (canJoin) setResult(joinTables(left, right, leftKey, rightKey, m.status))
  }

  function loadExample() {
    first.replace(example.first)
    second.replace(example.second)
    setResult(
      joinTables(example.first.table, example.second.table, 0, 0, m.status)
    )
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2">
        <CsvInput state={first} side="first" keyColumn={leftKey} messages={m} />
        <CsvInput
          state={second}
          side="second"
          keyColumn={rightKey}
          messages={m}
        />
      </div>
      {left && right && (
        <p className="text-sm text-muted-foreground">{m.keyHint}</p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          className="min-h-11 w-full sm:min-h-0 sm:w-auto"
          disabled={!canJoin}
          onClick={join}
        >
          <Merge aria-hidden="true" /> {m.join}
        </Button>
        {!left && !right && (
          <Button
            className="min-h-11 w-full sm:min-h-0 sm:w-auto"
            variant="outline"
            onClick={loadExample}
          >
            {m.example}
          </Button>
        )}
      </div>
      {result && <Preview result={result} messages={m} lang={lang} />}
    </div>
  )
}
