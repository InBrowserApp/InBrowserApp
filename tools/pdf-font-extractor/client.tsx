import { useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, FileText, LoaderCircle } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./extract"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import type english from "./messages/en.json"
export type Messages = typeof english

type Props = { lang: string; messages: Messages }
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function Client({ lang, messages: m }: Props) {
  const [name, setName] = useState("")
  const [reply, setReply] = useState<Result>()
  const task = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(file: File) {
    setName(file.name)
    setReply(undefined)
    task.run(file, setReply, () => setReply("failed"))
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!name || undefined}
    >
      <FileDropPicker
        compactName
        name={name}
        onFile={open}
        accept=".pdf,application/pdf"
        formats="PDF"
        labels={m}
        icon={FileText}
      />
      <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
      {name &&
        (!reply ? (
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
                setName("")
              }}
            >
              {m.cancel}
            </Button>
          </div>
        ) : typeof reply === "string" ? (
          <p role="alert" className="text-sm text-destructive">
            {m[reply]}
          </p>
        ) : (
          <List result={reply} lang={lang} messages={m} />
        ))}
    </div>
  )
}
function List({
  result: { files, skipped },
  lang,
  messages: m,
}: Props & { result: Exclude<Result, string> }) {
  const [zip, setZip] = useState<"zipping" | "zipError">()
  const task = useWorkerTask<File[], Blob | null>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function downloadAll() {
    setZip("zipping")
    task.run(
      files.map(({ file }) => file),
      (archive) => {
        if (archive) downloadBlob(archive, "fonts.zip")
        setZip(archive ? undefined : "zipError")
      },
      () => setZip("zipError")
    )
  }
  const size = fileSizeFormatter(lang)
  const count = (label: string, n: number) =>
    label.replace("{n}", n.toLocaleString(lang))
  return (
    <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium" role="status">
          {files.length || skipped ? count(m.count, files.length) : m.empty}
        </p>
        {files.length > 1 && (
          <Button
            className={button}
            onClick={downloadAll}
            disabled={zip === "zipping"}
          >
            {zip === "zipping" ? (
              <>
                <LoaderCircle className="motion-safe:animate-spin" />
                {m.zipping}
              </>
            ) : (
              <>
                <Download />
                {m.all}
              </>
            )}
          </Button>
        )}
      </div>
      {zip === "zipError" && (
        <p role="alert" className="text-sm text-destructive">
          {m.zipError}
        </p>
      )}
      {skipped > 0 && (
        <p role="status" className="text-sm">
          {count(m.skipped, skipped)}
        </p>
      )}
      {files.length > 0 && (
        <>
          <p className="text-sm text-muted-foreground">{m.note}</p>
          <ul>
            {files.map(({ file, subset }) => (
              <li
                key={file.name}
                className="flex flex-wrap items-center justify-between gap-3 border-t py-3 last:pb-0"
              >
                <div className="min-w-0 flex-1 basis-40">
                  <bdi dir="ltr" className="font-mono text-sm">
                    {file.name}
                  </bdi>
                  <p className="text-sm text-muted-foreground">
                    <bdi dir="ltr">{size(file.size)}</bdi>
                    {subset && " · " + m.subset}
                  </p>
                </div>
                <Button
                  variant="outline"
                  className={button}
                  aria-label={m.download + " " + file.name}
                  onClick={() => downloadBlob(file, file.name)}
                >
                  <Download />
                  {m.download}
                </Button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
