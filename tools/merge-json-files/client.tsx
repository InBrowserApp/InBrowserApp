import { useRef, useState } from "react"
import {
  FileMergePanel,
  FileMoveButtons,
} from "@workspace/ui/components/tool/file-merge-panel"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { fits, type Request, type Reply } from "./core/merge"
import type english from "./messages/en.json"
export type Messages = typeof english
type Entry = { file: File; id: number }
function sample() {
  return [
    new File(
      ['{"ui":{"theme":"light","size":12},"tags":["app"]}'],
      "base.json"
    ),
    new File(['{"ui":{"theme":"dark"},"tags":["web"]}'], "local.json"),
  ]
}
export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const picker = useRef<HTMLButtonElement>(null)
  const nextId = useRef(0)
  const [files, setFiles] = useState<Entry[]>([])
  const [collect, setCollect] = useState(false)
  const [limit, setLimit] = useState(false)
  const [reply, setReply] = useState<Reply>()
  const { run, cancel } = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function select(next: Entry[], asArray = collect) {
    const batch = next.map((item) => item.file)
    if (!fits(batch)) {
      setLimit(true)
      return
    }
    setLimit(false)
    setFiles(next)
    setCollect(asArray)
    setReply(undefined)
    if (!batch.length) {
      cancel()
      return
    }
    run({ collect: asArray, files: batch }, setReply, () => setReply("failed"))
  }
  function move(index: number, offset: number) {
    const next = files.slice()
    next.splice(index, 1)
    next.splice(index + offset, 0, files[index]!)
    select(next)
  }
  const result = reply === "failed" ? undefined : reply
  return (
    <FileMergePanel
      pickerRef={picker}
      lang={lang}
      accept=".json,application/json"
      formats="JSON"
      messages={m}
      files={files.map(({ file, id }, i) => ({
        id,
        name: file.name,
        count: result?.invalid.includes(i) ? "unreadable" : file.size,
      }))}
      onAdd={(batch) =>
        select([
          ...files,
          ...batch.map((file) => ({ file, id: nextId.current++ })),
        ])
      }
      onRemove={(id) => select(files.filter((item) => item.id !== id))}
      sample={sample}
      fileActions={(_, index) => (
        <FileMoveButtons
          name={files[index]!.file.name}
          index={index}
          count={files.length}
          messages={m}
          onMove={move}
        />
      )}
    >
      {limit && (
        <p role="alert" className="text-sm text-destructive">
          {m.limit}
        </p>
      )}
      {!files.length && (
        <p className="text-center text-sm text-muted-foreground">{m.limits}</p>
      )}
      {files.length > 0 && (
        <>
          <div className="flex flex-wrap justify-between gap-2">
            <Button
              variant="outline"
              className="h-auto min-h-10 whitespace-normal"
              disabled={files.length < 2}
              onClick={() =>
                select(
                  [...files].sort((a, b) =>
                    a.file.name.localeCompare(b.file.name, lang, {
                      numeric: true,
                    })
                  )
                )
              }
            >
              {m.sort}
            </Button>
            <Button
              variant="ghost"
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => {
                select([])
                requestAnimationFrame(() => picker.current?.focus())
              }}
            >
              {m.clear}
            </Button>
          </div>
          <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
            {m.mode}
            <select
              className="h-11 max-w-full rounded-md border border-input bg-background px-2"
              value={collect ? "collect" : "merge"}
              onChange={(e) => select(files, e.target.value === "collect")}
            >
              <option value="merge">{m.merge}</option>
              <option value="collect">{m.collect}</option>
            </select>
          </label>
          {!collect && (
            <p className="text-sm text-muted-foreground">{m.rules}</p>
          )}
          {!reply ? (
            <p role="status" className="text-sm">
              {m.reading}
            </p>
          ) : reply === "failed" || reply.invalid.length ? (
            <p role="alert" className="text-sm text-destructive">
              {reply === "failed" || reply.readFailed ? m.failed : m.invalid}
            </p>
          ) : files.length === 1 ? (
            <p role="status" className="text-sm">
              {m.another}
            </p>
          ) : !reply.text ? (
            <p role="status" className="text-sm">
              {m.mixed}
            </p>
          ) : (
            <>
              {reply.overwrites > 0 && (
                <p className="text-sm font-medium" role="status">
                  {m.overwrites} · {reply.overwrites.toLocaleString(lang)}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-medium">{m.preview}</h2>
                <div className="flex flex-wrap gap-2">
                  <ToolCopyButton
                    value={reply.text}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.copyFailed}
                    className="h-auto min-h-11 whitespace-normal"
                  />
                  <Button
                    className="h-auto min-h-11 whitespace-normal"
                    onClick={() =>
                      downloadBlob(
                        new Blob([reply.text!], { type: "application/json" }),
                        "merged.json"
                      )
                    }
                  >
                    <Download aria-hidden="true" />
                    {m.download}
                  </Button>
                </div>
              </div>
              <pre
                role="region"
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll long previews.
                tabIndex={0}
                aria-label={m.preview}
                dir="ltr"
                className="max-h-72 overflow-auto rounded-lg border bg-muted/40 p-3 text-sm wrap-anywhere whitespace-pre-wrap"
              >
                {reply.text.slice(0, 8000).replace(/[\ud800-\udbff]$/, "")}
              </pre>
              {reply.text.length > 8000 && (
                <p className="text-sm text-muted-foreground">{m.partial}</p>
              )}
            </>
          )}
        </>
      )}
    </FileMergePanel>
  )
}
