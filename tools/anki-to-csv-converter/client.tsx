import { useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result, Request } from "./core/notes"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function AnkiToCsvConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File | null>()
  const [html, setHtml] = useState(false)
  const [result, setResult] = useState<Result>()
  const previewId = useId()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File | null, keepHtml = html) {
    setFile(file)
    setResult(undefined)
    run({ file, html: keepHtml }, setResult, () =>
      setResult({ error: "error" })
    )
  }
  const data = result && "preview" in result ? result : undefined
  const num = new Intl.NumberFormat(lang).format
  const headers = data
    ? [
        ...Array.from({ length: data.fields }, (_, i) =>
          m.field.replace("{n}", num(i + 1))
        ),
        m.tags,
      ]
    : []
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={file !== undefined ? (file?.name ?? "example.apkg") : ""}
        compactName
        labels={{ ...m, privacy: file !== undefined ? undefined : m.privacy }}
        buttonRef={button}
        accept=".apkg"
        formats="APKG · 200 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => {
            button.current?.focus()
            open(null)
          },
        }}
      />
      {(!result || data) && (
        <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={html}
            className="size-4 accent-primary"
            onChange={(e) => {
              setHtml(e.target.checked)
              if (file !== undefined) open(file, e.target.checked)
            }}
          />
          {m.html}
        </label>
      )}
      {file !== undefined && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {data ? (
              <div role="status" className="flex flex-wrap gap-3">
                <h2 className="font-semibold">
                  {m.total} <bdi>{num(data.total)}</bdi>
                </h2>
                <p>
                  {m.fields} <bdi>{num(data.fields)}</bdi>
                </p>
              </div>
            ) : result && "error" in result ? (
              <p role="alert" className="text-destructive">
                {m[result.error]}
              </p>
            ) : (
              <p role="status">{m.busy}</p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                className={action}
                variant="ghost"
                onClick={() => {
                  cancel()
                  setFile(undefined)
                  setHtml(false)
                  setResult(undefined)
                  button.current?.focus()
                }}
              >
                <Eraser />
                {m.clear}
              </Button>
              {data && (
                <Button
                  className={action}
                  onClick={() => downloadBlob(data.file, "anki-notes.csv")}
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </div>
          {data && (
            <>
              {data.protected && <p className="text-sm">{m.protected}</p>}
              <p id={previewId} className="text-sm text-muted-foreground">
                {m.preview}
              </p>
              <div
                role="region"
                aria-labelledby={previewId}
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through the preview.
                tabIndex={0}
                className="max-h-96 overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
              >
                <table
                  className="w-full table-fixed text-start text-sm sm:min-w-(--table-width)"
                  style={
                    {
                      "--table-width": headers.length * 160 + "px",
                    } as React.CSSProperties
                  }
                >
                  <thead className="sticky top-0 bg-muted max-sm:sr-only">
                    <tr>
                      {headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="p-2 text-start font-medium"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data.preview.map((row, i) => (
                      <tr
                        key={i}
                        className="max-sm:grid max-sm:gap-1 max-sm:p-3"
                      >
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className="min-w-0 align-top [overflow-wrap:anywhere] sm:p-2"
                          >
                            <span
                              aria-hidden="true"
                              className="text-xs text-muted-foreground sm:hidden"
                            >
                              {headers[j]}
                            </span>
                            <div
                              className="line-clamp-3 whitespace-pre-wrap"
                              title={cell}
                            >
                              <bdi dir="auto">{cell || "—"}</bdi>
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  )
}
