import { useRef, useState } from "react"
import {
  FileMergePanel,
  FileMoveButtons,
} from "@workspace/ui/components/tool/file-merge-panel"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Table2 } from "@workspace/ui/icons"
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
          {reply && "output" in reply && reply.missing > 0 && (
            <p role="alert" className="text-sm font-medium">
              {m.missing.replace("{count}", reply.missing.toLocaleString(lang))}
            </p>
          )}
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
                className="h-auto min-h-11 max-w-full min-w-0 [overflow-wrap:anywhere] whitespace-normal"
                onClick={() => downloadBlob(reply.output, "merged.xlsx")}
              >
                <Download aria-hidden="true" />
                <span className="min-w-0">{m.download}</span>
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
            <div
              className="max-h-80 overflow-auto"
              role="region"
              aria-label={m.preview}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard access to long lists of tabs.
              tabIndex={0}
            >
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
          )}
        </>
      )}
      <p className="text-sm text-muted-foreground">{m.note}</p>
    </FileMergePanel>
  )
}
