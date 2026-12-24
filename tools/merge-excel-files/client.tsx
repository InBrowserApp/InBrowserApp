import { useRef, useState } from "react"
import { FileMergePanel } from "@workspace/ui/components/tool/file-merge-panel"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowDown, ArrowUp, Download, Table2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Reply } from "./core/merge"
import type english from "./messages/en.json"
export type Messages = typeof english
type Entry = { file: File; id: number }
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
  const [limit, setLimit] = useState(false)
  const [reply, setReply] = useState<Reply>()
  const { run, cancel } = useWorkerTask<File[], Reply>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function select(next: Entry[]) {
    const batch = next.map((item) => item.file)
    if (
      batch.length > 30 ||
      batch.reduce((sum, file) => sum + file.size, 0) > 30 * 1024 * 1024
    ) {
      setLimit(true)
      return
    }
    setLimit(false)
    setFiles(next)

    setReply(undefined)
    if (batch.length < 2) {
      cancel()
      return
    }
    run(batch, setReply, () => setReply({ error: "failed" }))
  }
  function move(index: number, offset: number) {
    const next = files.slice()
    next.splice(index, 1)
    next.splice(index + offset, 0, files[index]!)
    select(next)
  }
  const invalid =
    reply && "error" in reply && reply.error === "invalid"
      ? reply.index
      : undefined
  return (
    <FileMergePanel
      pickerRef={picker}
      lang={lang}
      accept=".xlsx"
      icon={Table2}
      formats="XLSX"
      messages={m}
      files={files.map(({ file, id }, i) => ({
        id,
        name: file.name,
        count: i === invalid ? "unreadable" : file.size,
      }))}
      onAdd={(batch) =>
        select([
          ...files,
          ...batch.map((file) => ({ file, id: nextId.current++ })),
        ])
      }
      onRemove={(id) => select(files.filter((item) => item.id !== id))}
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
          <div className="flex flex-wrap items-center justify-between gap-2">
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
            {reply && "output" in reply && (
              <Button
                className="h-auto min-h-11 whitespace-normal"
                onClick={() => downloadBlob(reply.output, "merged.xlsx")}
              >
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            )}
          </div>
          {files.length === 1 ? (
            <p role="status" className="text-sm">
              {m.another}
            </p>
          ) : !reply ? (
            <p role="status" className="text-sm">
              {m.reading}
            </p>
          ) : "error" in reply ? (
            <p role="alert" className="text-sm text-destructive">
              {m[reply.error]}
            </p>
          ) : (
            <>
              {reply.missing > 0 && (
                <p role="alert" className="text-sm font-medium">
                  {m.missing.replace(
                    "{count}",
                    reply.missing.toLocaleString(lang)
                  )}
                </p>
              )}
              <div className="max-h-80 overflow-auto">
                <table className="w-full table-fixed text-start text-sm wrap-anywhere">
                  <caption className="mb-2 text-start font-medium">
                    {m.preview}
                  </caption>
                  <thead className="sticky top-0 bg-muted">
                    <tr>
                      {[m.source, m.original, m.final].map((label) => (
                        <th key={label} scope="col" className="p-2 text-start">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {reply.tabs.map((tab) => (
                      <tr key={tab.final} className="border-t">
                        <td className="p-2">
                          <bdi>{files[tab.index]!.file.name}</bdi>
                        </td>
                        <td className="p-2">
                          <bdi>{tab.original}</bdi>
                        </td>
                        <td className="p-2 font-medium">
                          <bdi>{tab.final}</bdi>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}
      <p className="text-sm text-muted-foreground">{m.note}</p>
    </FileMergePanel>
  )
}
