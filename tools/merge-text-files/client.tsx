import { useRef, useState } from "react"
import { FileMergePanel } from "@workspace/ui/components/tool/file-merge-panel"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { ArrowDown, ArrowUp, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import {
  fits,
  separators,
  type Settings,
  type Request,
  type Reply,
} from "./core/merge"
import type english from "./messages/en.json"
export type Messages = typeof english
type Entry = { file: File; id: number }
function sample() {
  return [1, 10, 2].map(
    (n) =>
      new File(
        [
          "2026-01-" +
            String(n).padStart(2, "0") +
            " 09:00   " +
            (20 + n) +
            " °C",
        ],
        "day" + n + ".txt"
      )
  )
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
  const [settings, setSettings] = useState<Settings>({
    separator: "line",
    headings: false,
  })
  const [limit, setLimit] = useState(false)
  const [reply, setReply] = useState<Reply>()
  const { run, cancel } = useWorkerTask<Request, Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function select(next: Entry[], options = settings) {
    const batch = next.map((item) => item.file)
    if (!fits(batch)) {
      setLimit(true)
      return
    }
    setLimit(false)
    setFiles(next)
    setSettings(options)
    setReply(undefined)
    if (!batch.length) {
      cancel()
      return
    }
    run({ ...options, files: batch }, setReply, () => setReply("failed"))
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
      accept=".txt,.log,.md,.markdown,text/plain,text/markdown"
      formats="TXT · LOG · MD"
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
        <div className="flex shrink-0 flex-col sm:flex-row">
          {[
            { offset: -1, Icon: ArrowUp, label: m.up },
            { offset: 1, Icon: ArrowDown, label: m.down },
          ].map(({ offset, Icon, label }) => (
            <Button
              key={offset}
              variant="ghost"
              size="icon"
              className="size-9 sm:size-8"
              aria-label={label.replace(
                "{name}",
                () => files[index]!.file.name
              )}
              disabled={!files[index + offset]}
              onClick={(event) => {
                if (event.detail === 0) {
                  const button = event.currentTarget
                  requestAnimationFrame(() => {
                    const target = !button.disabled
                      ? button
                      : offset < 0
                        ? button.nextElementSibling
                        : button.previousElementSibling
                    if (target instanceof HTMLButtonElement) target.focus()
                  })
                }
                move(index, offset)
              }}
            >
              <Icon aria-hidden="true" />
            </Button>
          ))}
        </div>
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
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <label className="flex flex-wrap items-center gap-2 text-sm">
              {m.separator}
              <select
                className="h-11 max-w-full rounded-md border border-input bg-background px-2"
                value={settings.separator}
                onChange={(e) =>
                  select(files, {
                    ...settings,
                    separator: e.target.value as Settings["separator"],
                  })
                }
              >
                {separators.map((key) => (
                  <option value={key} key={key}>
                    {m[key]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <Checkbox
                checked={settings.headings}
                onCheckedChange={(value) =>
                  select(files, { ...settings, headings: value === true })
                }
              />
              {m.headings}
            </label>
          </div>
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
          ) : !reply.output?.size ? (
            <p role="status" className="text-sm">
              {m.empty}
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-medium">{m.preview}</h2>
                <Button
                  className="h-auto min-h-11 whitespace-normal"
                  onClick={() => downloadBlob(reply.output!, "merged.txt")}
                >
                  <Download aria-hidden="true" />
                  {m.download}
                </Button>
              </div>
              <pre
                role="region"
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll long previews.
                tabIndex={0}
                aria-label={m.preview}
                dir="auto"
                className="max-h-72 overflow-auto rounded-lg border bg-muted/40 p-3 text-sm wrap-anywhere whitespace-pre-wrap"
              >
                {reply.preview}
              </pre>
              {reply.partial && (
                <p className="text-sm text-muted-foreground">{m.partial}</p>
              )}
            </>
          )}
        </>
      )}
    </FileMergePanel>
  )
}
