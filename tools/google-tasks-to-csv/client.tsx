import { useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/tasks"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function GoogleTasksToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const previewId = useId()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File[], Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(files: File[]) {
    const first = files[0]!.name
    setName(files.length > 1 ? `(+${num(files.length - 1)}) ${first}` : first)
    setResult(undefined)
    run(files, setResult, () => setResult({ error: "error" }))
  }
  function sample() {
    button.current?.focus()
    const tasks = {
      kind: "tasks#taskLists",
      items: [
        {
          title: "Work",
          id: "w",
          items: [
            {
              id: "a",
              title: "Plan a workshop",
              status: "needsAction",
              due: "2026-05-19T00:00:00Z",
            },
            {
              id: "b",
              title: "Book a room",
              status: "completed",
              parent: "a",
              notes: "Check projector",
              completed: "2026-05-12T12:30:00Z",
            },
            {
              id: "c",
              title: "Send invitations",
              status: "needsAction",
              parent: "a",
              scheduled_time: [{ start: "2026-05-14T09:00:00+02:00" }],
            },
          ],
        },
        {
          title: "Home",
          id: "h",
          items: [{ id: "d", title: "Collect parcel", status: "completed" }],
        },
      ],
    }
    open([new File([JSON.stringify(tasks)], "Tasks.json")])
  }
  function status(value: string) {
    if (value === "needsAction") return m.open
    if (value === "completed") return m.done
    if (value === "deleted") return m.deleted
    return value
  }
  const data = result && "preview" in result ? result : undefined
  const headers = [m.task, m.list, m.parent, m.status]
  const num = new Intl.NumberFormat(lang).format
  const skipped = result && "skipped" in result && result.skipped > 0 && (
    <span className="block">
      {m.skipped} <bdi>{num(result.skipped)}</bdi>
    </span>
  )
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        compactName
        labels={m}
        buttonRef={button}
        accept=".json"
        multiple={false}
        formats="JSON"
        onFiles={open}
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
                {skipped}
              </div>
            ) : result && "error" in result ? (
              <p role="alert" className="text-destructive">
                {m[result.error]}
                {skipped}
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
                  onClick={() => downloadBlob(data.file, "google-tasks.csv")}
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </div>
          {data && (
            <>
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
                <table className="w-full table-fixed text-start text-sm">
                  <thead className="sticky top-0 bg-muted max-sm:sr-only">
                    <tr>
                      {headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="p-2 text-start font-medium sm:first:w-[28%] sm:last:w-[26%]"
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
                              className="line-clamp-3"
                              title={j === 3 ? status(cell) : cell}
                            >
                              <bdi>
                                {(j === 3 ? status(cell) : cell) || "—"}
                              </bdi>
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
