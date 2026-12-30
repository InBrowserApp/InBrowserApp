import { useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/board"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function TrelloJsonToCsv({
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
    const board = {
      lists: [
        { id: "l1", name: "Review", closed: false },
        { id: "l2", name: "Done", closed: false },
      ],
      members: [
        { id: "a", fullName: "Ana" },
        { id: "b", fullName: "Sam" },
      ],
      cards: [
        {
          name: "Release notes",
          idList: "l1",
          idMembers: ["a", "b"],
          due: "2026-04-15T12:00:00Z",
          labels: [{ name: "Docs" }],
          closed: false,
        },
        {
          name: "Homepage",
          idList: "l2",
          idMembers: ["b"],
          closed: false,
          dueComplete: true,
        },
      ],
    }
    open([new File([JSON.stringify(board)], "board.json")])
  }
  const data = result && "preview" in result ? result : undefined
  const headers = [m.card, m.list, m.members, m.due]
  const num = new Intl.NumberFormat(lang).format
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
                <span>
                  {m.skipped} <bdi>{num(data.skipped)}</bdi>
                </span>
              </div>
            ) : result && "error" in result ? (
              <p role="alert" className="text-destructive">
                {m[result.error]}
                {result.error === "empty" && result.skipped > 0 && (
                  <span className="block">
                    {m.skipped} <bdi>{num(result.skipped)}</bdi>
                  </span>
                )}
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
                  onClick={() => downloadBlob(data.file, "trello-cards.csv")}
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
                            <div className="line-clamp-3" title={cell}>
                              <bdi dir={j === 3 ? "ltr" : "auto"}>
                                {cell || "—"}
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
