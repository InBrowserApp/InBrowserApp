import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Request, Result } from "./core/chat"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function TelegramChatToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File>()
  const [selection, setSelection] = useState<{
    chats: string[]
    index: number
  }>()
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File, index?: number) {
    setFile(file)
    setSelection((prev) =>
      index !== undefined && prev ? { ...prev, index } : undefined
    )
    setResult(undefined)
    run(
      { file, index },
      (res) => {
        if (res.chats) setSelection({ chats: res.chats, index: res.index! })
        setResult(res)
      },
      () => setResult({ error: "error" })
    )
  }
  function sample() {
    const first = {
      id: 1,
      date: "2025-04-12T09:30:00",
      type: "message",
      from: "Alex",
      from_id: "user1",
      text: m.sampleOne,
    }
    open(
      new File(
        [
          JSON.stringify({
            chats: {
              list: [
                {
                  name: m.sampleChat,
                  id: 42,
                  type: "personal_chat",
                  messages: [
                    first,
                    {
                      ...first,
                      id: 2,
                      date: "2025-04-12T09:32:00",
                      from: "Sam",
                      from_id: "user2",
                      text: [{ type: "bold", text: m.sampleTwo }],
                      reply_to_message_id: 1,
                    },
                  ],
                },
                {
                  name: m.sampleOther,
                  id: 56,
                  type: "saved_messages",
                  messages: [{ ...first, text: "🍞 🥛 🍎" }],
                },
              ],
            },
          }),
        ],
        "result.json"
      )
    )
  }
  const data = result && "preview" in result ? result : undefined
  const headers = [m.date, m.sender, m.body]
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        labels={m}
        buttonRef={button}
        accept=".json,application/json"
        formats="JSON · UTF-8 · 64 MiB"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {file && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          {selection && (
            <label className="grid min-w-0 grid-cols-1 gap-1 text-sm font-medium">
              {m.chat}
              <select
                className="h-10 w-full min-w-0 truncate rounded-md border bg-background px-2"
                value={selection.index}
                onChange={(e) => open(file, Number(e.target.value))}
                disabled={selection.chats.length === 1}
              >
                {selection.chats.map((label, i) => (
                  <option key={i} value={i} dir="auto">
                    {label}
                  </option>
                ))}
              </select>
            </label>
          )}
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
                {m[result.error]}{" "}
                {result.skipped ? m.skipped + " " + num(result.skipped) : null}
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
                  setSelection(undefined)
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
                  onClick={() => downloadBlob(data.file, "telegram-chat.csv")}
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </div>
          {data && (
            <>
              <p className="text-sm text-muted-foreground">{m.preview}</p>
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
            </>
          )}
        </section>
      )}
    </div>
  )
}
