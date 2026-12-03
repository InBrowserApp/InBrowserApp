import { useEffect, useEffectEvent, useRef, useState } from "react"
import { defaultLanguage, type Language } from "@workspace/ocr-models/languages"
import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OcrLanguagePicker } from "@workspace/ui/components/tool/ocr-language-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, Download, ImageUp, ScanText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type messagesEn from "./messages/en.json"
import type { Cover } from "./regions"
import { Review } from "./review"

type Messages = typeof messagesEn

type Screenshot = {
  id: number
  file: File
  reviewed: boolean
  scanned?: Language
  covers: Cover[]
}

function format(message: string, values: Record<string, string>) {
  return message.replace(/\{(\w+)\}/g, (_, name: string) => values[name]!)
}

export default function ScreenshotRedactor({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [entries, setEntries] = useState<Screenshot[]>([])
  const [selected, setSelected] = useState<number>()
  const [language, setLanguage] = useState(() => defaultLanguage(lang))
  const [invalid, setInvalid] = useState(false)
  const [scanning, setScanning] = useState<{ current: number; total: number }>()
  const [scanFailed, setScanFailed] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [exportFailed, setExportFailed] = useState(false)
  const nextId = useRef(0)
  const job = useRef<AbortController | null>(null)
  const number = new Intl.NumberFormat(lang)
  const activeIndex = Math.max(
    0,
    entries.findIndex((entry) => entry.id === selected)
  )
  const active = entries[activeIndex]
  const next =
    entries.find((entry, index) => index > activeIndex && !entry.reviewed) ??
    entries.find((entry, index) => index < activeIndex && !entry.reviewed)
  const reviewed = entries.filter((entry) => entry.reviewed).length
  const needsScan = entries.filter((e) => !e.reviewed && e.scanned !== language)

  async function addFiles(files: File[]) {
    const additions: Screenshot[] = []
    for (const file of files) {
      try {
        const source = await loadStillPhotoSource(file)
        source.cleanup?.()
        additions.push({
          id: nextId.current++,
          file,
          reviewed: false,
          covers: [],
        })
      } catch {
        // Keep the rest of the batch when an individual file cannot be opened.
      }
    }
    setInvalid(additions.length !== files.length)
    setEntries((list) => [...list, ...additions])
  }

  const paste = useEffectEvent((event: ClipboardEvent) => {
    if (
      exporting ||
      event.defaultPrevented ||
      (event.target instanceof Element &&
        event.target.closest("input,textarea,[contenteditable=true]"))
    )
      return
    const files = Array.from(event.clipboardData?.files ?? []).filter((file) =>
      file.type.startsWith("image/")
    )
    if (files.length) {
      event.preventDefault()
      void addFiles(files)
    }
  })

  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => paste(event)
    window.addEventListener("paste", onPaste)
    return () => {
      window.removeEventListener("paste", onPaste)
      job.current?.abort()
    }
  }, [])

  function update(id: number, change: (entry: Screenshot) => Screenshot) {
    setEntries((list) =>
      list.map((entry) => (entry.id === id ? change(entry) : entry))
    )
  }

  async function scan() {
    const run = new AbortController()
    job.current = run
    setScanFailed(false)
    setScanning({ current: 1, total: needsScan.length })
    try {
      const { scanScreenshots } = await import("./scan")
      const failed = await scanScreenshots(
        needsScan,
        language,
        run.signal,
        (current) => setScanning({ current, total: needsScan.length }),
        (id, suggestions) => {
          update(id, (entry) => ({
            ...entry,
            scanned: language,
            covers: [
              ...entry.covers.filter((cover) => cover.kind === "manual"),
              ...suggestions,
            ],
          }))
        }
      )
      setScanFailed(failed)
    } catch {
      if (!run.signal.aborted) setScanFailed(true)
    } finally {
      job.current = null
      setScanning(undefined)
    }
  }

  async function download() {
    setExporting(true)
    setExportFailed(false)
    try {
      const { exportScreenshots } = await import("./export")
      const { blob, name } = await exportScreenshots(entries)
      downloadBlob(blob, name)
    } catch {
      setExportFailed(true)
    } finally {
      setExporting(false)
    }
  }

  const countLabel = format(m.reviewedCount, {
    reviewed: number.format(reviewed),
    total: number.format(entries.length),
  })

  return (
    <div className="grid min-w-0 gap-4">
      <div inert={exporting}>
        <FileDropPicker
          name={entries.length ? m.files : ""}
          formats="PNG, JPEG, WebP"
          accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
          icon={ImageUp}
          labels={m}
          onFiles={(files) => void addFiles(files)}
        />
      </div>
      {invalid && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.invalidImages}
        </p>
      )}
      {active && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <ToolPanelCard className="h-auto min-w-0">
            <ToolPanelCardContent className="gap-4">
              <div className="grid gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h2 className="font-semibold">{m.files}</h2>
                  <p className="text-sm text-muted-foreground" role="status">
                    {countLabel}
                  </p>
                </div>
                <ul
                  aria-label={m.files}
                  className="flex min-w-0 gap-1 overflow-x-auto p-0.5 lg:block lg:max-h-56 lg:space-y-1 lg:overflow-y-auto"
                >
                  {entries.map((entry) => (
                    <li
                      key={entry.id}
                      className="w-[min(9rem,70vw)] shrink-0 lg:w-auto"
                    >
                      <Button
                        type="button"
                        variant={entry.id === active.id ? "secondary" : "ghost"}
                        aria-current={
                          entry.id === active.id ? "true" : undefined
                        }
                        className="h-auto min-h-11 w-full min-w-0 justify-between gap-2 text-start"
                        onClick={() => setSelected(entry.id)}
                      >
                        <span className="min-w-0 [overflow-wrap:anywhere] whitespace-normal">
                          <bdi>{entry.file.name}</bdi>
                          <small className="block text-xs text-muted-foreground">
                            {entry.reviewed ? m.reviewed : m.pending}
                          </small>
                        </span>
                        {entry.reviewed && (
                          <Check aria-hidden="true" className="shrink-0" />
                        )}
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-2 border-t pt-3">
                <OcrLanguagePicker
                  lang={lang}
                  language={language}
                  onChange={setLanguage}
                  disabled={Boolean(scanning)}
                  messages={m}
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={!scanning && (!needsScan.length || exporting)}
                  onClick={
                    scanning ? () => job.current?.abort() : () => void scan()
                  }
                >
                  {!scanning && (
                    <ScanText aria-hidden="true" data-icon="inline-start" />
                  )}
                  {scanning ? m.cancel : m.scan}
                </Button>
                {scanning && (
                  <p role="status" className="text-xs text-muted-foreground">
                    {format(m.scanning, {
                      current: number.format(scanning.current),
                      total: number.format(scanning.total),
                    })}
                  </p>
                )}
                {!scanning && scanFailed && needsScan.length > 0 && (
                  <p role="status" className="text-xs text-muted-foreground">
                    {m.scanFailed}
                  </p>
                )}
              </div>
            </ToolPanelCardContent>
          </ToolPanelCard>

          <Review
            stageKey={active.id}
            file={active.file}
            covers={active.covers}
            reviewed={active.reviewed}
            locked={Boolean(scanning) || exporting}
            exporting={exporting}
            hasNext={Boolean(next)}
            m={m}
            number={number}
            onEdit={(change) =>
              update(active.id, (entry) => ({
                ...entry,
                reviewed: false,
                covers: change(entry.covers),
              }))
            }
            onConfirm={() => {
              update(active.id, (entry) => ({ ...entry, reviewed: true }))
              if (next) setSelected(next.id)
            }}
            onRemove={() =>
              setEntries((list) =>
                list.filter((entry) => entry.id !== active.id)
              )
            }
          />
          <div className="flex flex-wrap items-center gap-3 lg:col-start-2">
            <Button
              type="button"
              disabled={reviewed !== entries.length || exporting}
              onClick={() => void download()}
            >
              <Download aria-hidden="true" data-icon="inline-start" />
              {exporting
                ? m.exporting
                : entries.length > 1
                  ? m.downloadZip
                  : m.downloadPng}
            </Button>
            {exportFailed && (
              <p role="status" className="text-sm text-destructive">
                {m.exportFailed}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
