import { useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Eye, Download, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Messages, Reply } from "./types"

const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [filename, setFilename] = useState("")
  const [reply, setReply] = useState<Reply>()
  const task = useWorkerTask<File, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function clear() {
    task.cancel()
    setReply(undefined)
    setFilename("")
  }
  function open(selected: File) {
    setFilename(selected.name)
    setReply(undefined)
    task.run(selected, setReply, () => setReply("failed"))
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!filename || undefined}
    >
      <FileDropPicker
        compactName
        name={filename}
        onFile={open}
        accept=".xlsx"
        formats="XLSX · 64 MiB"
        labels={m}
        icon={Eye}
      />
      {!filename ? (
        <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
      ) : !reply ? (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span role="status" className="flex items-center gap-2 text-sm">
            <LoaderCircle className="size-4 motion-safe:animate-spin" />
            {m.busy}
          </span>
          <Button variant="outline" className={button} onClick={clear}>
            {m.cancel}
          </Button>
        </div>
      ) : typeof reply === "string" ? (
        <p
          role={reply === "empty" ? "status" : "alert"}
          className={reply === "empty" ? "text-sm" : "text-sm text-destructive"}
        >
          {m[reply]}
        </p>
      ) : (
        <>
          <div className="min-w-0 rounded-xl border bg-card">
            <h2 role="status" className="border-b px-4 py-3 font-medium">
              {m.found} · {reply.sheets.length.toLocaleString(lang)}
            </h2>
            <ul
              aria-label={m.found}
              className="max-h-72 divide-y overflow-auto"
            >
              {reply.sheets.map(({ name, state }) => (
                <li
                  key={name}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm"
                >
                  <bdi className="font-medium whitespace-pre-wrap">{name}</bdi>
                  <span className="text-muted-foreground">{m[state]}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-muted-foreground">{m.warning}</p>
          <div className="flex flex-wrap gap-2">
            <Button
              className={button}
              onClick={() => {
                const suffix = "-visible.xlsx"
                downloadBlob(
                  reply.blob,
                  fitDownloadName(
                    filename.replace(/\.xlsx$/i, ""),
                    suffix.length
                  ) + suffix
                )
              }}
            >
              <Download />
              {m.download}
            </Button>
            <Button variant="outline" className={button} onClick={clear}>
              {m.clear}
            </Button>
          </div>
        </>
      )}
      {typeof reply === "string" && (
        <Button
          variant="outline"
          className={button + " justify-self-start"}
          onClick={clear}
        >
          {m.clear}
        </Button>
      )}
    </div>
  )
}
