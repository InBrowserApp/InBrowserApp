import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Switch } from "@workspace/ui/components/ui/switch"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Download, FileMusic, Gauge, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Preview } from "./preview"
import type { Format, Messages } from "./types"

const accept =
  "audio/*,.mp3,.wav,.flac,.aac,.m4a,.m4b,.ogg,.oga,.opus,.aiff,.aif,.aifc,.wma,.ape,.wv,.amr,.ac3,.caf,.weba"
const presets = [0.5, 0.75, 1, 1.25, 1.5, 2]

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const active = useRef<AbortController | null>(null)
  const [source, setSource] = useState<{ file: File; revision: number }>()
  const [speed, setSpeed] = useState(1)
  const [preservePitch, setPreservePitch] = useState(true)
  const [format, setFormat] = useState<Format>("mp3")
  const [status, setStatus] = useState<"exporting" | "failed" | null>(null)
  const [result, setResult] = useState<File | null>(null)
  const busy = status === "exporting"
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })

  useEffect(() => () => active.current?.abort(), [])

  function clearResult() {
    setResult(null)
    setStatus(null)
  }

  function chooseFile(file: File) {
    active.current?.abort()
    active.current = null
    setSource((previous) => ({ file, revision: (previous?.revision ?? 0) + 1 }))
    clearResult()
  }

  function chooseSpeed(value: number) {
    if (value === speed) return
    setSpeed(value)
    clearResult()
  }

  async function exportAudio() {
    if (!source || active.current) return
    const request = new AbortController()
    const { signal } = request
    active.current = request
    setResult(null)
    setStatus("exporting")
    try {
      const { renderAudio } = await import("./media")
      const output = await renderAudio(
        source.file,
        { speed, preservePitch, format },
        signal
      )
      if (!signal.aborted) {
        setResult(output)
        setStatus(null)
      }
    } catch {
      if (!signal.aborted) setStatus("failed")
    } finally {
      if (active.current === request) {
        active.current = null
        if (signal.aborted) setStatus(null)
      }
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept={accept}
        formats="MP3, WAV, M4A, FLAC, Opus, AIFF, WMA, APE"
        icon={FileMusic}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropFile,
          privacy: source ? undefined : m.privacy,
        }}
        onFile={chooseFile}
      />

      {source && (
        <ToolPanelCard>
          <ToolPanelCardContent padding="none">
            <div className="grid gap-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label className="text-sm font-medium" htmlFor={`${id}-speed`}>
                  {m.speed}
                </label>
                <span className="font-semibold tabular-nums" aria-hidden="true">
                  <bdi>{number.format(speed)}×</bdi>
                </span>
              </div>
              <input
                id={`${id}-speed`}
                type="range"
                min={0.5}
                max={2}
                step={0.05}
                value={speed}
                disabled={busy}
                dir="ltr"
                aria-valuetext={`${number.format(speed)}×`}
                className="block h-6 w-full cursor-pointer accent-primary disabled:opacity-50"
                onChange={(event) =>
                  chooseSpeed(event.currentTarget.valueAsNumber)
                }
              />
              <div
                className="grid grid-cols-3 gap-2 sm:max-w-md sm:grid-cols-6"
                dir="ltr"
              >
                {presets.map((value) => (
                  <Button
                    key={value}
                    type="button"
                    variant={speed === value ? "secondary" : "outline"}
                    size="sm"
                    className="min-h-11 tabular-nums sm:min-h-8"
                    aria-pressed={speed === value}
                    disabled={busy}
                    onClick={() => chooseSpeed(value)}
                  >
                    <bdi>{number.format(value)}×</bdi>
                  </Button>
                ))}
              </div>
              <div className="flex min-h-8 items-center gap-2.5">
                <Switch
                  id={`${id}-pitch`}
                  checked={preservePitch}
                  disabled={busy}
                  onCheckedChange={(checked) => {
                    setPreservePitch(checked)
                    clearResult()
                  }}
                />
                <label className="text-sm font-medium" htmlFor={`${id}-pitch`}>
                  {m.preservePitch}
                </label>
              </div>
            </div>

            <Preview
              key={source.revision}
              file={source.file}
              speed={speed}
              preservePitch={preservePitch}
              messages={m}
            />

            <div className="grid gap-3 border-t p-4 sm:p-5">
              <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div className="grid min-w-0 gap-2">
                  <label
                    className="text-sm font-medium"
                    htmlFor={`${id}-format`}
                  >
                    {m.outputFormat}
                  </label>
                  <select
                    id={`${id}-format`}
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-50"
                    value={format}
                    disabled={busy}
                    onChange={(event) => {
                      setFormat(event.currentTarget.value as Format)
                      clearResult()
                    }}
                  >
                    <option value="mp3">MP3</option>
                    <option value="wav">WAV (16-bit PCM)</option>
                  </select>
                </div>
                {busy ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-10"
                    onClick={() => active.current?.abort()}
                  >
                    {m.cancel}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="min-h-10"
                    onClick={() => void exportAudio()}
                  >
                    <Gauge aria-hidden="true" data-icon="inline-start" />
                    {m.export}
                  </Button>
                )}
              </div>
              <p
                role="status"
                className={
                  busy
                    ? "flex items-center gap-2 text-sm text-muted-foreground"
                    : "sr-only"
                }
              >
                {busy ? (
                  <>
                    <LoaderCircle
                      aria-hidden="true"
                      className="size-4 shrink-0 motion-safe:animate-spin"
                    />
                    {m.exporting}
                  </>
                ) : (
                  <bdi>{result?.name}</bdi>
                )}
              </p>
              {status === "failed" && (
                <p role="alert" className="text-sm text-destructive">
                  {m.exportFailed}
                </p>
              )}
              {result && (
                <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-muted/20 p-3">
                  <FileMusic
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground"
                  />
                  <p
                    className="min-w-0 flex-1 basis-24 text-sm font-medium wrap-anywhere"
                    id={`${id}-result`}
                  >
                    <bdi>{result.name}</bdi>
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-describedby={`${id}-result`}
                    className="min-h-10 sm:min-h-8"
                    onClick={() => downloadBlob(result, result.name)}
                  >
                    <Download aria-hidden="true" data-icon="inline-start" />
                    {m.download}
                  </Button>
                </div>
              )}
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
