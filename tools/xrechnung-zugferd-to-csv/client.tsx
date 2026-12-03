import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, ReceiptText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { batchCsv, cellValue, columns, readBatch } from "./core/batch"
import type { Batch } from "./core/batch"
import { exampleFiles } from "./example"
import type { Messages } from "./types"

type Selection = {
  label: string
  total: number
  current: number
  batch?: Batch
}

const previewLimit = 8
const mobileFields = columns.filter(
  (column) => column !== "number" && column !== "seller"
)

function InvoicePreview({
  rows,
  label,
  messages: m,
}: {
  rows: Batch["rows"]
  label: string
  messages: Messages
}) {
  return (
    <>
      <div className="grid min-w-0 gap-3 lg:hidden">
        {rows.map((row, index) => (
          <div key={index} className="min-w-0 space-y-3 rounded-md border p-3">
            <div className="min-w-0 wrap-anywhere">
              <p className="font-medium">
                <bdi>{row.number}</bdi>
              </p>
              {row.seller && (
                <p className="text-sm text-muted-foreground">
                  <bdi>{row.seller}</bdi>
                </p>
              )}
            </div>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {mobileFields.map((column) => (
                <div
                  key={column}
                  className={
                    column === "source" ? "col-span-2 min-w-0" : "min-w-0"
                  }
                >
                  <dt className="wrap-anywhere text-muted-foreground">
                    {m[column]}
                  </dt>
                  <dd className="wrap-anywhere tabular-nums">
                    <bdi>{cellValue(row, column, m) || "—"}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div
        role="region"
        aria-label={label}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of the invoice table.
        tabIndex={0}
        className="hidden min-w-0 overflow-x-auto rounded-md border focus-visible:outline-2 focus-visible:outline-ring lg:block"
      >
        <table className="w-full border-collapse text-sm">
          <thead className="bg-muted/50">
            <tr className="[&>th:first-child]:min-w-36">
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-2.5 py-2 text-start font-medium wrap-anywhere"
                >
                  {m[column]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t align-top">
                {columns.map((column) => (
                  <td
                    key={column}
                    className="px-2.5 py-2 wrap-anywhere tabular-nums"
                  >
                    <bdi>{cellValue(row, column, m) || "—"}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selection, setSelection] = useState<Selection>()
  const pending = useRef<AbortController | undefined>(undefined)
  useEffect(() => () => pending.current?.abort(), [])

  const number = new Intl.NumberFormat(lang)
  async function select(files: File[]) {
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    const total = files.length
    const label =
      total === 1
        ? files[0]!.name
        : m.filesSelected.replace("{count}", number.format(total))
    const initial = { label, total, current: 1 }
    setSelection(initial)
    const batch = await readBatch(files, controller.signal, (current) =>
      setSelection({ ...initial, current })
    )
    if (!controller.signal.aborted) setSelection({ ...initial, batch })
  }

  const batch = selection?.batch
  const reading = selection && !batch
  const ready = batch?.rows.length
    ? m.results.replace("{count}", number.format(batch.rows.length))
    : ""
  const skipped = batch?.skipped.length
    ? m.skipped.replace("{count}", number.format(batch.skipped.length))
    : ""

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={selection?.label ?? ""}
        accept=".xml,.pdf,application/xml,text/xml,application/pdf"
        formats={m.formats}
        icon={ReceiptText}
        labels={m}
        compactName
        example={{
          label: m.example,
          onClick: () => void select(exampleFiles()),
        }}
        onFiles={(files) => void select(files)}
      />
      <div
        role="status"
        className={
          reading
            ? "flex items-center gap-2 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {reading ? (
          <>
            <Spinner aria-hidden="true" />
            {m.reading
              .replace("{current}", number.format(selection.current))
              .replace("{total}", number.format(selection.total))}
          </>
        ) : (
          [ready, skipped].filter(Boolean).join(". ")
        )}
      </div>
      {batch && (
        <ToolPanelCard>
          <ToolPanelCardContent className="min-w-0 gap-3">
            {ready && (
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{ready}</h2>
                <Button
                  type="button"
                  className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                  onClick={() =>
                    downloadBlob(batchCsv(batch.rows, m), "invoices.csv")
                  }
                >
                  <Download aria-hidden="true" />
                  {m.download}
                </Button>
              </div>
            )}
            {skipped && (
              <details
                open={!ready}
                className="min-w-0 rounded-md border px-3 py-2 text-sm"
              >
                <summary className="cursor-pointer font-medium text-destructive">
                  {skipped}
                </summary>
                <ul className="mt-2 grid min-w-0 gap-2">
                  {batch.skipped.map(({ source, error }, index) => (
                    <li key={index} className="min-w-0 wrap-anywhere">
                      <p className="font-medium">
                        <bdi>{source}</bdi>
                      </p>
                      <p className="text-muted-foreground">{m[error]}</p>
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {ready && (
              <InvoicePreview
                rows={batch.rows.slice(0, previewLimit)}
                label={ready}
                messages={m}
              />
            )}
            {batch.rows.length > previewLimit && (
              <p className="text-sm text-muted-foreground">
                {m.previewLimited
                  .replace("{shown}", number.format(previewLimit))
                  .replace("{total}", number.format(batch.rows.length))}
              </p>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
