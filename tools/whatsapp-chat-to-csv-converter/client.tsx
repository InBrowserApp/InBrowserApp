import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import {
  preferredDateOrder,
  type DateOrder,
} from "@tool/whatsapp-chat-viewer/transcript"
import type { Request, Result } from "./core/chat"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function WhatsAppChatToCsv({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File>()
  const [order, setOrder] = useState<DateOrder>()
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File, choice?: DateOrder) {
    setFile(file)
    setOrder(choice)
    setResult(undefined)
    run(
      { file, order: choice ?? preferredDateOrder(lang) },
      (res) => {
        setOrder("order" in res ? res.order : undefined)
        setResult(res)
      },
      () => setResult({ error: "readError" })
    )
  }
  function sample() {
    button.current?.focus()
    open(
      new File(
        [
          `[04/05/2026, 09:30] Alex: ${m.sampleOne}\n[04/05/2026, 09:32] Sam: ${m.sampleTwo}`,
        ],
        "_chat.txt"
      )
    )
  }
  const data = result && "preview" in result ? result : undefined
  const headers = [m.date, m.time, m.sender, m.body]
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        labels={m}
        buttonRef={button}
        accept=".txt,.zip,text/plain,application/zip"
        formats="TXT · ZIP"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {file && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          {order && (
            <label className="grid min-w-0 grid-cols-1 gap-1 text-sm font-medium sm:max-w-xs">
              {m.dateOrder}
              <select
                className="h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base font-normal"
                value={order}
                onChange={(e) => open(file, e.target.value as DateOrder)}
              >
                <option value="dayFirst">{m.dayFirst}</option>
                <option value="monthFirst">{m.monthFirst}</option>
              </select>
            </label>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {data ? (
              <h2 role="status" className="font-semibold">
                {m.total} <bdi>{data.total.toLocaleString(lang)}</bdi>
              </h2>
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
                  setOrder(undefined)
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
                  onClick={() => downloadBlob(data.file, "whatsapp-chat.csv")}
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
              <div
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep the scrollable preview keyboard accessible.
                tabIndex={0}
                role="region"
                aria-label={m.preview}
                className="max-h-96 overflow-auto rounded-lg border"
              >
                <table className="w-full table-fixed text-start text-sm">
                  <thead className="sticky top-0 bg-muted max-sm:sr-only">
                    <tr>
                      {headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="p-2 text-start font-medium sm:first:w-[19%] sm:last:w-[42%] sm:[&:nth-child(2)]:w-[15%]"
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
