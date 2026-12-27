import { useMemo, useState } from "react"
import type { Messages as Shared } from "@tool/csv-to-ofx-converter/copy"
import Workspace from "@tool/csv-to-ofx-converter/workspace"
import { ColumnSelect, Field, Select } from "@tool/csv-to-ofx-converter/fields"
import {
  Preview,
  type StatementOutput,
} from "@tool/csv-to-ofx-converter/preview"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { prepare, tableError, type Options } from "./core/qif"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { lang: string; messages: Messages; shared: Shared }

export default function CsvToQifConverter({
  lang,
  messages: q,
  shared,
}: Props) {
  const m = {
    ...shared,
    description: q.payee,
    rowsSkipped: q.rows,
    split: q.split,
    download: q.download,
    dateOrder: q.inputDate,
    readError: shared.readError + " " + q.limit,
  }
  return (
    <Workspace
      lang={lang}
      messages={m}
      variant="csv"
      read={async (file) => {
        if (file.size > 8 * 1024 * 1024) throw new Error("size")
        const { readCsv } = await import("@tool/csv-to-ofx-converter/csv")
        return readCsv(await file.arrayBuffer(), lang)
      }}
      adapter={{
        validate: (table) => {
          const error = tableError(table)
          return error ? q[error] : null
        },
        render: (statement) => (
          <QifOutput
            lang={lang}
            messages={q}
            shared={m}
            statement={statement}
          />
        ),
      }}
    />
  )
}

function QifOutput({
  lang,
  messages: q,
  shared: m,
  statement,
}: Props & { statement: StatementOutput }) {
  const [options, setOptions] = useState<Options>({
    account: "Bank",
    order: "month",
    memo: -1,
    category: -1,
  })
  const output = useMemo(
    () => prepare(statement, options),
    [statement, options]
  )
  const file = typeof output === "string" ? null : output
  return (
    <div className="min-w-0 [overflow-wrap:anywhere]">
      <section className="grid min-w-0 gap-3 border-b p-4 sm:p-5">
        <h2 className="font-heading text-lg font-semibold">{q.title}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={m.accountType}>
            <Select
              value={options.account}
              onChange={(e) =>
                setOptions({
                  ...options,
                  account: e.target.value as Options["account"],
                })
              }
            >
              <option value="Bank">{q.bank}</option>
              <option value="CCard">{m.card}</option>
              <option value="Cash">{q.cash}</option>
            </Select>
          </Field>
          <Field label={q.outputDate}>
            <Select
              value={options.order}
              onChange={(e) =>
                setOptions({
                  ...options,
                  order: e.target.value as Options["order"],
                })
              }
            >
              <option value="month">MM/DD/YYYY</option>
              <option value="day">DD/MM/YYYY</option>
            </Select>
          </Field>
          {(["memo", "category"] as const).map((key) => (
            <ColumnSelect
              label={q[key]}
              key={key}
              headers={statement.table.headers}
              placeholder={m.none}
              value={options[key]}
              onChange={(index) => setOptions({ ...options, [key]: index })}
            />
          ))}
        </div>
        {typeof output === "string" && (
          <p role="alert" className="text-sm text-destructive">
            {q[output]}
          </p>
        )}
        {file && (
          <details className="text-sm" open>
            <summary className="cursor-pointer font-medium">{q.first}</summary>
            <pre
              dir="ltr"
              className="mt-2 max-h-44 overflow-auto rounded-lg bg-muted p-3 text-xs whitespace-pre-wrap"
            >
              {file.preview}
            </pre>
          </details>
        )}
      </section>
      <Preview
        m={m}
        lang={lang}
        result={
          output === "both" || output === "duplicate" ? null : statement.result
        }
        currency=""
        blocked={!file}
        download={() => {
          if (file)
            downloadBlob(
              new Blob([file.file()], {
                type: "application/qif; charset=utf-8",
              }),
              statement.name.replace(/\.[^.]+$/, "") + ".qif"
            )
        }}
      />
    </div>
  )
}
