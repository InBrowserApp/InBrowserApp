import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser, Activity } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { example } from "./example"
import { csv, label, type Result } from "./core/csv"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function AppleHealthToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const [type, setType] = useState("")
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File) {
    setType("")
    setName(file.name)
    setResult(undefined)
    run(file, setResult, () => setResult({ error: "error" }))
  }
  const groups = result && "groups" in result ? result.groups : []
  const selected = type ? groups.filter((g) => g.type === type) : groups
  const total = selected.reduce((sum, g) => sum + g.total, 0)
  const preview = selected.flatMap((g) => g.preview).slice(0, 10)
  const suffix = label(type)
    .replace(/[^a-zA-Z0-9_]+/g, "")
    .slice(0, 80)
  const headers = [m.date, m.type, m.value, m.source]
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        compactName
        labels={m}
        buttonRef={button}
        icon={Activity}
        accept=".xml,application/xml,text/xml"
        formats="XML · UTF-8 · 2 GiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () => open(new File([example], "export.xml")),
        }}
      />
      {name && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {total > 0 ? (
              <div role="status" className="flex flex-wrap gap-3">
                <h2 className="font-semibold">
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
              {total > 0 && (
                <Button
                  className={action}
                  onClick={() =>
                    downloadBlob(
                      csv(selected),
                      suffix
                        ? "apple-health-" + suffix + ".csv"
                        : "apple-health.csv"
                    )
                  }
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </div>
          {total > 0 && (
            <>
              {groups.length > 1 && (
                <label className="grid gap-1.5 text-sm font-medium">
                  {m.type}
                  <select
                    className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option value="">{m.all}</option>
                    {groups.map((g) => (
                      <option dir="ltr" key={g.type} value={g.type}>
                        {label(g.type)} ({num(g.total)})
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <p className="text-sm text-muted-foreground">{m.note}</p>
              <div
                key={type}
                className="max-h-96 overflow-auto rounded-lg border"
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
                    {preview.map((row, i) => (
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
                              dir={j === 0 ? "ltr" : "auto"}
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

              {total > preview.length && (
                <p className="text-sm text-muted-foreground">{m.preview}</p>
              )}
            </>
          )}
        </section>
      )}
    </div>
  )
}
