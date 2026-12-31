import { useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser, ListMusic } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { example } from "./example"
import type { Result } from "./core/library"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function ItunesXmlToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const [index, select] = useState(0)
  const previewId = useId()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File) {
    select(0)
    setName(file.name)
    setResult(undefined)
    run(file, setResult, () => setResult({ error: "error" }))
  }
  const groups = result && "groups" in result ? result.groups : []
  const group = groups[index]
  const total = group?.total ?? 0
  const headers = [m.title, m.artist, m.album, m.plays]
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        compactName
        labels={m}
        buttonRef={button}
        icon={ListMusic}
        accept=".xml,application/xml,text/xml"
        formats="XML · UTF-8 · 128 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => {
            button.current?.focus()
            open(new File([example], "Library.xml"))
          },
        }}
      />
      {name && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {group ? (
              <div role="status" className="flex flex-wrap gap-3">
                <h2 id={previewId} className="font-semibold">
                  {m.total} <bdi>{num(total)}</bdi>
                </h2>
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
              {group && total > 0 && (
                <Button
                  className={action}
                  onClick={() =>
                    downloadBlob(
                      group.file,
                      index
                        ? "itunes-playlist-" + index + ".csv"
                        : "itunes-library.csv"
                    )
                  }
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </div>
          {group && (
            <>
              {groups.length > 1 && (
                <label className="grid gap-1.5 text-sm font-medium">
                  {m.playlist}
                  <select
                    className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                    value={index}
                    onChange={(e) => select(Number(e.target.value))}
                  >
                    {groups.map((g, i) => (
                      <option key={i} value={i}>
                        {i ? num(i) + " · " + g.name : m.all} ({num(g.total)})
                      </option>
                    ))}
                  </select>
                </label>
              )}
              {group.missing > 0 && (
                <p role="status" className="text-sm">
                  {m.missing} <bdi>{num(group.missing)}</bdi>
                </p>
              )}
              {total > 0 && (
                <>
                  <p className="text-sm text-muted-foreground">
                    {m.note} {total > group.preview.length && m.preview}
                  </p>
                  <div
                    key={index}
                    role="region"
                    aria-labelledby={previewId}
                    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through the preview.
                    tabIndex={0}
                    className="max-h-96 overflow-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <table className="w-full table-fixed text-start text-sm">
                      <thead className="sticky top-0 bg-muted max-sm:sr-only">
                        <tr>
                          {headers.map((h) => (
                            <th
                              key={h}
                              scope="col"
                              className="p-2 text-start font-medium sm:first:w-[27%] sm:nth-2:w-[28%]"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {group.preview.map((row, i) => (
                          <tr
                            key={i}
                            className="max-sm:grid max-sm:gap-1 max-sm:p-3"
                          >
                            {row.map((cell, j) => (
                              <td
                                key={j}
                                className="min-w-0 align-top [overflow-wrap:anywhere] tabular-nums sm:p-2"
                              >
                                <span
                                  aria-hidden="true"
                                  className="text-xs text-muted-foreground sm:hidden"
                                >
                                  {headers[j]}
                                </span>
                                <bdi
                                  dir="auto"
                                  className="line-clamp-3 whitespace-pre-wrap [[dir=rtl]_&]:text-right"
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
                </>
              )}
            </>
          )}
        </section>
      )}
    </div>
  )
}
