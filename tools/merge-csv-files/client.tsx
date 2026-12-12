import { useEffect, useRef, useState } from "react"
import {
  FileMergePanel,
  FileMergeStats,
} from "@workspace/ui/components/tool/file-merge-panel"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { ArrowDown, ArrowUp, Download, Table2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sampleFiles } from "./sample"
import type { Messages } from "./types"
import type { Request, Reply } from "./worker"

type Selected = { id: number; file: File }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const nextId = useRef(0)
  const [files, setFiles] = useState<Selected[]>([])
  const [includeSource, setIncludeSource] = useState(false)
  const [reply, setReply] = useState<Reply | "failed">()
  const format = new Intl.NumberFormat(lang)

  const worker = useRef<Worker | null>(null)
  function stop() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => stop, [])

  function select(next: Selected[], source = includeSource) {
    stop()
    setFiles(next)
    setIncludeSource(source)
    setReply(undefined)
    if (!next.length) return
    try {
      const current = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = current
      function finish(value: Reply | "failed") {
        if (worker.current !== current) return
        stop()
        setReply(value)
      }
      current.onmessage = (event: MessageEvent<Reply | "failed">) =>
        finish(event.data)
      current.onerror = current.onmessageerror = () => finish("failed")
      current.postMessage({
        files: next.map((item) => item.file),
        includeSource: source,
      } satisfies Request)
    } catch {
      stop()
      setReply("failed")
    }
  }

  function move(index: number, offset: number) {
    const next = files.slice()
    next.splice(index, 1)
    next.splice(index + offset, 0, files[index]!)
    select(next)
  }

  const result = reply === "failed" ? undefined : reply
  const merged = result?.merged
  return (
    <FileMergePanel
      lang={lang}
      accept=".csv,.tsv,text/csv,text/tab-separated-values"
      formats="CSV · TSV"
      icon={Table2}
      messages={m}
      files={files.map(({ file, id }, index) => {
        const status = result?.files[index]
        return {
          id,
          name: file.name,
          count:
            typeof status === "object" || reply === "failed"
              ? "unreadable"
              : status,
        }
      })}
      onAdd={(batch) =>
        select([
          ...files,
          ...batch.map((file) => ({ id: nextId.current++, file })),
        ])
      }
      onRemove={(id) => select(files.filter((item) => item.id !== id))}
      sample={sampleFiles}
      fileActions={(_, index) => (
        <div className="flex shrink-0 flex-col sm:flex-row">
          {[
            { offset: -1, Icon: ArrowUp, label: m.up },
            { offset: 1, Icon: ArrowDown, label: m.down },
          ].map(({ offset, Icon, label }) => (
            <Button
              key={offset}
              variant="ghost"
              size="icon"
              className="size-9 sm:size-8"
              aria-label={label.replace(
                "{name}",
                () => files[index]!.file.name
              )}
              disabled={!files[index + offset]}
              onClick={(event) => {
                if (event.detail === 0 && !files[index + 2 * offset]) {
                  const sibling =
                    offset < 0
                      ? event.currentTarget.nextElementSibling
                      : event.currentTarget.previousElementSibling
                  if (sibling instanceof HTMLButtonElement)
                    requestAnimationFrame(() => sibling.focus())
                }
                move(index, offset)
              }}
            >
              <Icon aria-hidden="true" />
            </Button>
          ))}
        </div>
      )}
    >
      {files.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex min-h-9 items-center gap-2 text-sm">
            <Checkbox
              checked={includeSource}
              onCheckedChange={(checked) => select(files, checked === true)}
            />
            {m.includeSource}
          </label>
          <Button variant="ghost" size="sm" onClick={() => select([])}>
            {m.clear}
          </Button>
        </div>
      )}
      {reply === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          {m.failed}
        </p>
      )}
      {result?.files.map((status, i) =>
        typeof status === "number" ? null : (
          <p
            role="alert"
            className="text-sm wrap-anywhere text-destructive"
            key={files[i]!.id}
          >
            <bdi className="font-medium">{files[i]!.file.name}</bdi>
            {" · "}
            {status.kind === "wide"
              ? m.wide.replace("{row}", format.format(status.row))
              : m[status.kind]}
          </p>
        )
      )}
      {files.length === 1 && typeof result?.files[0] === "number" && (
        <p role="status" className="text-sm">
          {m.another}
        </p>
      )}
      {merged && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <div role="status">
              <FileMergeStats
                format={format}
                stats={[
                  [m.rows, merged.total],
                  [m.columns, merged.headers.length],
                ]}
              />
            </div>
            <Button
              className="h-auto min-h-11 w-full whitespace-normal sm:min-h-9 sm:w-auto"
              onClick={() => downloadBlob(merged.output, "merged.csv")}
            >
              <Download aria-hidden="true" /> {m.download}
            </Button>
          </div>
          {merged.missing && (
            <p className="text-sm text-muted-foreground">{m.blank}</p>
          )}
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-medium">{m.preview}</h2>
            {merged.total > merged.preview.length && (
              <p className="text-sm text-muted-foreground">
                {m.showing.replace(
                  "{count}",
                  format.format(merged.preview.length)
                )}
              </p>
            )}
          </div>
          <div
            role="region"
            aria-label={m.preview}
            className="min-w-0 overflow-x-auto rounded-lg border"
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for wide tables.
            tabIndex={0}
          >
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  {merged.headers.map((header) => (
                    <th
                      scope="col"
                      key={header}
                      className="max-w-72 px-3 py-2 text-start font-medium wrap-break-word"
                    >
                      <bdi>{header}</bdi>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {merged.preview.map((row, i) => (
                  <tr className="border-t" key={i}>
                    {row.map((value, j) => (
                      <td
                        key={merged.headers[j]}
                        className="max-w-72 px-3 py-2 align-top wrap-break-word whitespace-pre-wrap"
                      >
                        <bdi>{value}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </FileMergePanel>
  )
}
