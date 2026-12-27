import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/bib"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function BibtexToCsv({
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
    const sample = `@article{parks2024,
  title = {${m.sampleArticle}},
  author = {Lee, Kim and Costa, Ana},
  year = {2024},
  keywords = {GIS, OpenStreetMap}
}
@book{maps2021,
  title = {${m.sampleBook}},
  author = {Rivera, Alex},
  year = {2021}
}`
    open(new File([sample], "references.bib"))
  }
  const data = result && "preview" in result ? result : undefined
  const headers = [m.key, m.title, m.authors, m.year]
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        labels={m}
        buttonRef={button}
        compactName
        accept=".bib,.bibtex,.txt,application/x-bibtex,text/plain"
        formats="BibTeX · UTF-8 · 10 MiB"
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
                  {m.columns} <bdi>{num(data.columns)}</bdi>
                </span>
              </div>
            ) : result && "error" in result ? (
              <p role="alert" className="text-destructive">
                {result.error === "invalid" && (
                  <strong className="block">
                    {m.line} <bdi>{num(result.line)}</bdi>
                  </strong>
                )}{" "}
                <span>{m[result.error]}</span>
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
                  onClick={() => downloadBlob(data.file, "references.csv")}
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </div>
          {data && (
            <>
              <p className="text-sm">{m.notice}</p>
              <div className="max-h-96 overflow-auto rounded-lg border">
                <table className="w-full table-fixed text-start text-sm">
                  <thead className="sticky top-0 bg-muted max-sm:sr-only">
                    <tr>
                      {headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="p-2 text-start font-medium sm:first:w-[22%] sm:last:w-[16%]"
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
                            className="min-w-0 align-top [overflow-wrap:anywhere] sm:p-2 rtl:text-right"
                          >
                            <span
                              aria-hidden="true"
                              className="text-xs text-muted-foreground sm:hidden"
                            >
                              {headers[j]}
                            </span>
                            <bdi
                              dir="auto"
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
