import { useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Preview } from "@workspace/ui/components/tool/animation-maker/preview"
import { Button } from "@workspace/ui/components/ui/button"
import { Film, LoaderCircle, Rewind, ArrowLeftRight } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Request, Reply } from "./core/reverse"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function GifReverser({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File>()
  const [bounce, setBounce] = useState(false)
  const [reply, setReply] = useState<
    Reply | { kind: "working" | "cancelled" }
  >()
  const task = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function run(file: File, bounce: boolean) {
    setFile(file)
    setReply({ kind: "working" })
    task.run({ file, bounce }, setReply, () => setReply({ kind: "failed" }))
  }
  const status = reply?.kind
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        labels={m}
        icon={Film}
        formats="GIF"
        accept=".gif,image/gif"
        onFile={(f) => run(f, bounce)}
      />
      <div
        className={
          status === "done" || status === "working"
            ? "grid min-w-0 items-start gap-4 md:grid-cols-2"
            : ""
        }
      >
        <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
          <h2 className="font-medium">{m.mode}</h2>
          <div className="flex flex-wrap gap-2">
            {(["reverse", "bounce"] as const).map((mode) => {
              const next = mode === "bounce"
              const selected = next === bounce
              return (
                <Button
                  key={mode}
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  onClick={() => {
                    if (selected) return
                    setBounce(next)
                    if (file) run(file, next)
                  }}
                >
                  {next ? <ArrowLeftRight /> : <Rewind />}
                  {m[mode]}
                </Button>
              )
            })}
          </div>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <div role="status" className="empty:sr-only">
            {reply?.kind === "done" && (
              <>
                <span className="sr-only">{bounce ? m.loop : m.preview}</span>
                <p className="flex justify-between gap-2 border-t pt-3 text-sm">
                  {m.frames}
                  <bdi className="font-medium">
                    {reply.count.toLocaleString(lang)}
                  </bdi>
                </p>
              </>
            )}
            {status === "working" && (
              <span className="flex items-center gap-2 text-sm">
                <LoaderCircle className="size-4 motion-safe:animate-spin" />
                {m.working}
              </span>
            )}
          </div>
          {status === "working" && (
            <Button
              className="justify-self-start"
              variant="outline"
              onClick={() => {
                task.cancel()
                setReply({ kind: "cancelled" })
              }}
            >
              {m.cancel}
            </Button>
          )}
          {(status === "invalid" ||
            status === "limit" ||
            status === "failed") && (
            <p role="alert" className="text-sm text-destructive">
              {m[status]}
            </p>
          )}
          {file && (status === "cancelled" || status === "failed") && (
            <Button
              className="justify-self-start"
              variant="outline"
              onClick={() => run(file, bounce)}
            >
              {m.retry}
            </Button>
          )}
        </section>
        {file && reply?.kind === "done" && (
          <Preview
            result={reply}
            messages={{ ...m, preview: bounce ? m.loop : m.preview }}
            language={lang}
            width={reply.width}
            height={reply.height}
            downloadName={
              file.name.replace(/\.gif$/i, "") +
              (bounce ? "-boomerang.gif" : "-reversed.gif")
            }
          />
        )}
      </div>
    </div>
  )
}
