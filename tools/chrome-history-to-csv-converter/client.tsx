import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/history"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function ChromeHistoryToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File) {
    setName(file.name)
    setResult(undefined)
    run(file, setResult, () => setResult({ error: "error" }))
  }
  function sample() {
    open(
      new File(
        [
          JSON.stringify({
            "Browser History": [
              {
                title: m.sampleArticle,
                url: "https://maps.example.org/parks",
                time_usec: 1704067200123456,
                page_transition: "LINK",
              },
              {
                title: m.sampleBook,
                url: "https://library.example.org/",
                time_usec: 1704063600000000,
                page_transition: "TYPED",
              },
            ],
          }),
        ],
        "History.json"
      )
    )
  }
  const data = result && "preview" in result ? result : undefined
  const headers = [m.time, m.host, m.title]
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        labels={m}
        buttonRef={button}
        accept=".json,application/json"
        formats="JSON · UTF-8 · 50 MiB"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {name && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {data ? (
              <div role="status" className="flex flex-wrap gap-3">
                <h2 className="font-semibold">
                  {m.total} <bdi>{num(data.total)}</bdi>
                </h2>
                <span>
                  {m.sites} <bdi>{num(data.sites)}</bdi>
                </span>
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
                  setName("")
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
                  onClick={() => downloadBlob(data.file, "chrome-history.csv")}
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </div>
          {data && (
            <>
              <div className="max-h-96 overflow-auto rounded-lg border">
                <table className="w-full table-fixed text-start text-sm">
                  <thead className="sticky top-0 bg-muted max-sm:sr-only">
                    <tr>
                      {headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="p-2 text-start font-medium sm:first:w-[32%] sm:last:w-[40%]"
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
                            <bdi
                              dir={j < 2 ? "ltr" : "auto"}
                              className="line-clamp-3"
                              title={cell}
                            >
                              {cell || "—"}
                            </bdi>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-muted-foreground">{m.preview}</p>
            </>
          )}
        </section>
      )}
    </div>
  )
}
