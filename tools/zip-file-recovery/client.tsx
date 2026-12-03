import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Download,
  FileArchive,
  LoaderCircle,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import type { ZipRecovery } from "@workspace/archive/recover-zip"
import type messages from "./messages/en.json"

type Output = { recovery: ZipRecovery; zip?: Blob | "packing" | "error" }
type State = "scanning" | "error" | Output | null

export default function ZipFileRecovery({
  messages: m,
  lang,
}: {
  messages: typeof messages
  lang: string
}) {
  const [name, setName] = useState("")
  const [state, setState] = useState<State>(null)
  const request = useRef<AbortController | null>(null)

  useEffect(() => () => request.current?.abort(), [])

  const output = typeof state === "object" ? state : null
  const { entries = [], skipped = [], partial } = output?.recovery ?? {}
  const namedSkipped = skipped.filter(Boolean)
  const hasEntries = entries.length > 0
  const number = new Intl.NumberFormat(lang)
  const summary = hasEntries
    ? m.count.replace("{count}", number.format(entries.length))
    : m.none
  const scanning = state === "scanning"
  const packing = output?.zip === "packing"
  const progress = scanning ? m.scanning : packing ? m.packing : ""
  const error =
    state === "error"
      ? m.openError
      : output?.zip === "error"
        ? m.packError
        : null

  async function open(file: File) {
    request.current?.abort()
    const active = new AbortController()
    request.current = active
    setName(file.name)
    setState("scanning")
    try {
      const { recoverZip } = await import("@workspace/archive/recover-zip")
      const recovery = await recoverZip(file, active.signal)
      if (!active.signal.aborted) setState({ recovery })
    } catch {
      if (!active.signal.aborted) setState("error")
    }
  }

  async function pack() {
    if (!output || packing) return
    const filename = name.replace(/\.zip$/i, "") + " - recovered.zip"
    if (output.zip instanceof Blob) {
      downloadBlob(output.zip, filename)
      return
    }
    const active = new AbortController()
    request.current = active
    setState({ ...output, zip: "packing" })
    try {
      const { createZip } = await import("@workspace/archive/write-zip")
      const zip = await createZip(
        output.recovery.entries,
        0,
        active.signal,
        () => {}
      )
      if (!active.signal.aborted) {
        setState({ ...output, zip })
        downloadBlob(zip, filename)
      }
    } catch {
      if (!active.signal.aborted) setState({ ...output, zip: "error" })
    }
  }

  function cancel() {
    request.current?.abort()
    if (scanning) {
      setName("")
      setState(null)
    } else if (output) {
      setState({ recovery: output.recovery })
    }
  }

  const size = fileSizeFormatter(lang)

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(name) || undefined}
    >
      <FileDropPicker
        name={name}
        compactName
        accept=".zip,application/zip"
        formats="ZIP"
        labels={m}
        icon={FileArchive}
        onFile={(file) => void open(file)}
      />
      <div
        className={progress ? "flex flex-wrap items-center gap-2" : "sr-only"}
      >
        <p role="status" className="flex items-center gap-2 text-sm">
          {progress ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="size-4 shrink-0 motion-safe:animate-spin"
              />
              {progress}
            </>
          ) : output ? (
            summary
          ) : null}
        </p>
        {progress && (
          <Button type="button" variant="outline" size="sm" onClick={cancel}>
            {m.cancel}
          </Button>
        )}
      </div>
      {error && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {output && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold">{m.recovered}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{summary}</p>
              </div>
              {hasEntries && (
                <Button
                  type="button"
                  className="h-auto min-h-11 max-w-full text-start whitespace-normal"
                  disabled={packing}
                  onClick={() => void pack()}
                >
                  <Download aria-hidden="true" />
                  {m.downloadAll}
                </Button>
              )}
            </div>
            {partial && hasEntries && (
              <p className="text-sm text-muted-foreground">{m.partial}</p>
            )}
            {hasEntries && (
              <ul className="divide-y rounded-md border">
                {entries.map(({ path, file }) => (
                  <li
                    key={path}
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <bdi
                        dir="ltr"
                        className="block text-sm font-medium wrap-anywhere"
                      >
                        {path}
                      </bdi>
                      <bdi className="text-xs text-muted-foreground">
                        {size(file.size)}
                      </bdi>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="min-h-10"
                      aria-label={`${m.download} ${path}`}
                      onClick={() => downloadBlob(file, file.name)}
                    >
                      <Download aria-hidden="true" />
                      {m.download}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
            {namedSkipped.length > 0 && (
              <details className="rounded-md border px-3 py-2 text-sm">
                <summary className="cursor-pointer py-1 font-medium">
                  {m.skipped} ({number.format(namedSkipped.length)})
                </summary>
                <ul className="mt-2 grid gap-1 text-muted-foreground">
                  {namedSkipped.map((path, index) => (
                    <li key={`${index}|${path}`}>
                      <bdi dir="ltr" className="wrap-anywhere">
                        {path}
                      </bdi>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
