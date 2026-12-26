import { useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Eraser, Download, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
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
  const [file, setFile] = useState<File>()
  const [reply, setReply] = useState<Reply>()
  const task = useWorkerTask<File, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const size = fileSizeFormatter(lang)
  function open(selected: File) {
    setFile(selected)
    setReply(undefined)
    task.run(selected, setReply, () => setReply("failed"))
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!file || undefined}
    >
      <FileDropPicker
        compactName
        name={file?.name ?? ""}
        onFile={open}
        accept=".ipynb"
        formats="IPYNB · 64 MiB"
        labels={m}
        icon={Eraser}
      />
      {!file ? (
        <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
      ) : !reply ? (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span role="status" className="flex items-center gap-2 text-sm">
            <LoaderCircle className="size-4 motion-safe:animate-spin" />
            {m.busy}
          </span>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              task.cancel()
              setFile(undefined)
            }}
          >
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
          <div role="status" className="grid gap-3">
            <dl className="grid grid-cols-2 gap-3 rounded-xl border bg-card p-4 sm:grid-cols-4">
              {[
                [m.outputs, reply.outputs.toLocaleString(lang)],
                [m.counts, reply.counts.toLocaleString(lang)],
                [m.before, size(file.size)],
                [m.after, size(reply.blob.size)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col justify-between gap-1"
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-lg font-semibold tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {reply.widgets && <p className="text-sm">{m.widgets}</p>}
          </div>
          <Button
            className={button + " justify-self-start"}
            onClick={() => {
              const suffix = "-cleared.ipynb"
              downloadBlob(
                reply.blob,
                fitDownloadName(
                  file.name.replace(/\.ipynb$/i, ""),
                  suffix.length
                ) + suffix
              )
            }}
          >
            <Download />
            {m.download}
          </Button>
        </>
      )}
      {(reply === "empty" || typeof reply === "object") && (
        <p className="text-sm text-muted-foreground">{m.warning}</p>
      )}
    </div>
  )
}
