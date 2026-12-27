import { useEffect, useMemo, useRef, useState } from "react"
import { createZip } from "@workspace/archive/write-zip"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Camera, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { names, type Capture } from "./core/names"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = "2024-03-05_14-07-09"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
type Batch = { files: File[]; captures?: Capture[] }
export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [batch, setBatch] = useState<Batch>()
  const [compact, setCompact] = useState(false)
  const [keep, setKeep] = useState(false)
  const [error, setError] = useState<"limit" | "failed" | "zipError">()
  const [progress, setProgress] = useState<number>()
  const active = useRef<AbortController>(null)
  useEffect(() => () => active.current?.abort(), [])
  const { run, cancel } = useWorkerTask<File[], Capture[]>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const rows = useMemo(
    () =>
      batch?.captures ? names(batch.files, batch.captures, compact, keep) : [],
    [batch, compact, keep]
  )
  const entries = rows.flatMap((row) =>
    row.path ? [{ file: row.file, path: row.path }] : []
  )
  const busy = progress !== undefined
  function clear() {
    cancel()
    active.current?.abort()
    active.current = null
    setProgress(undefined)
    setError(undefined)
    setBatch(undefined)
  }
  function read(files: File[]) {
    clear()
    if (
      files.length > 300 ||
      files.reduce((sum, f) => sum + f.size, 0) > 500_000_000
    ) {
      setError("limit")
      return
    }
    setBatch({ files })
    run(
      files,
      (captures) => setBatch({ files, captures }),
      () => {
        setError("failed")
        setBatch(undefined)
      }
    )
  }
  async function download() {
    const request = new AbortController()
    active.current = request
    setError(undefined)
    setProgress(0)
    try {
      const blob = await createZip(
        entries,
        0,
        request.signal,
        ({ percent }) => {
          if (!request.signal.aborted) setProgress(percent)
        }
      )
      request.signal.throwIfAborted()
      downloadBlob(blob, "photos-by-date.zip")
    } catch {
      if (!request.signal.aborted) setError("zipError")
    } finally {
      if (active.current === request) {
        active.current = null
        setProgress(undefined)
      }
    }
  }
  const sample =
    (compact ? example.replaceAll("-", "") : example) +
    (keep ? "_IMG_4081" : "") +
    ".JPG"
  return (
    <div
      data-tool="rename-photos-by-date"
      className="grid min-w-0 gap-4 wrap-anywhere"
    >
      <FileDropPicker
        name={
          batch ? m.batch + " · " + batch.files.length.toLocaleString(lang) : ""
        }
        accept=".jpg,.jpeg,.heic,.png,.tif,.tiff"
        formats="JPEG · HEIC · PNG · TIFF"
        labels={m}
        icon={Camera}
        onFiles={read}
      />
      <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.format}
          <select
            className="h-11 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
            dir="ltr"
            disabled={busy}
            value={compact ? "compact" : "standard"}
            onChange={(e) => setCompact(e.target.value === "compact")}
          >
            <option value="standard">{example}</option>
            <option value="compact">{example.replaceAll("-", "")}</option>
          </select>
        </label>
        <label className="flex min-h-11 min-w-0 flex-auto basis-40 cursor-pointer items-center gap-2 text-sm">
          <Checkbox
            checked={keep}
            disabled={busy}
            onCheckedChange={(v) => setKeep(v === true)}
          />
          {m.keep}
        </label>
        {batch && (
          <Button
            variant="outline"
            className={action + " ms-auto"}
            onClick={clear}
          >
            {batch.captures ? m.clear : m.cancel}
          </Button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m[error]}
        </p>
      )}
      {!batch ? (
        <div className="flex flex-wrap items-baseline gap-2 rounded-xl border bg-muted/40 p-4 text-sm">
          <span className="text-muted-foreground">{m.example}</span>
          <bdi dir="ltr" className="font-mono">
            IMG_4081.JPG → {sample}
          </bdi>
        </div>
      ) : !batch.captures ? (
        <p role="status">{m.reading}</p>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-base font-semibold">{m.preview}</h2>
            <p role="status" className="text-sm text-muted-foreground">
              {m.ready} {entries.length} · {m.skipped}{" "}
              {rows.length - entries.length}
            </p>
            {busy ? (
              <Button
                variant="outline"
                className={action + " ms-auto"}
                onClick={() => active.current?.abort()}
              >
                {m.cancel} · {m.packing} {progress}%
              </Button>
            ) : (
              <Button
                className={action + " ms-auto"}
                onClick={download}
                disabled={!entries.length}
              >
                <Download />
                {m.download}
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{m.note}</p>
          <div
            className="max-h-[28rem] overflow-auto rounded-xl border"
            role="region"
            aria-label={m.preview}
            // Keyboard users need to scroll the full list.
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
          >
            <table className="w-full table-fixed text-sm">
              <thead className="sticky top-0 bg-muted">
                <tr>
                  <th className="w-2/5 px-3 py-2 text-start">{m.original}</th>
                  <th className="px-3 py-2 text-start">{m.renamed}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ file, path, error: reason }, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-3 py-3">
                      <bdi>{file.name}</bdi>
                    </td>
                    <td className="px-3 py-3">
                      {reason ? (
                        <span className="text-muted-foreground">
                          {m[reason]}
                        </span>
                      ) : (
                        <bdi dir="ltr" className="font-mono">
                          {path}
                        </bdi>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
