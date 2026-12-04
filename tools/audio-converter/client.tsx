import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowLeftRight, FileMusic } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { FileQueue } from "./file-queue"
import { availableBitrates, formats } from "./formats"
import type { Format } from "./formats"
import type { Item, Job, Messages, Notice } from "./types"

const accept =
  "audio/*,.mp3,.wav,.flac,.aac,.m4a,.m4b,.ogg,.oga,.opus,.aiff,.aif,.aifc,.wma,.ape,.wv,.amr,.ac3,.caf,.weba"
const selectClass =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-50"

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const fieldId = useId()
  const active = useRef<AbortController | null>(null)
  const counter = useRef(0)
  const [items, setItems] = useState<Item[]>([])
  const [format, setFormat] = useState<Format>("mp3")
  const [bitrate, setBitrate] = useState(192)
  const [job, setJob] = useState<Job | null>(null)
  const [notice, setNotice] = useState<Notice | null>(null)
  const outputs = items.flatMap(({ result }) => (result ? [result] : []))
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const bitrates = availableBitrates(format)
  const effectiveBitrate = Math.min(bitrate, bitrates.at(-1)!)

  useEffect(() => () => active.current?.abort(), [])

  function addFiles(files: File[]) {
    const additions = files.map((file) => ({ id: counter.current++, file }))
    setItems((current) => [...current, ...additions])
    setNotice(null)
  }

  function removeFile(id: number) {
    setItems((current) => current.filter((item) => item.id !== id))
    setNotice(null)
  }

  function start(job: Job) {
    const controller = new AbortController()
    active.current = controller
    setNotice(null)
    setJob(job)
    return controller.signal
  }

  function finish() {
    active.current = null
    setJob(null)
  }

  async function convert() {
    if (active.current || !items.length) return
    const signal = start({ kind: "convert" })
    setItems((current) => current.map(({ id, file }) => ({ id, file })))
    try {
      const { convertBatch } = await import("./media")
      await convertBatch(
        items.map(({ file }) => file),
        format,
        effectiveBitrate,
        signal,
        (index) => setJob({ kind: "convert", id: items[index]!.id }),
        (index, result) => {
          const id = items[index]!.id
          setItems((current) =>
            current.map((item) => (item.id === id ? { ...item, result } : item))
          )
        }
      )
      if (!signal.aborted) setNotice("converted")
    } catch {
      if (!signal.aborted) setNotice("conversionFailed")
    } finally {
      finish()
    }
  }

  async function downloadZip() {
    if (active.current) return
    const signal = start({ kind: "zip" })
    try {
      const { createZip } = await import("@workspace/archive/write-zip")
      const archive = await createZip(
        outputs.map((file) => ({ path: file.name, file })),
        0,
        signal,
        () => {}
      )
      if (!signal.aborted) downloadBlob(archive, "converted-audio.zip")
    } catch {
      if (!signal.aborted) setNotice("zipFailed")
    } finally {
      finish()
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={items.length ? m.files : ""}
        accept={accept}
        formats="MP3, M4A, WAV, FLAC, Ogg, Opus, AIFF, WMA, APE, WV"
        icon={FileMusic}
        labels={{
          chooseFile: m.chooseFiles,
          changeFile: m.addFiles,
          dropHint: m.dropFiles,
          privacy: items.length ? undefined : m.privacy,
        }}
        onFiles={addFiles}
      />

      <ToolPanelCard>
        <ToolPanelCardContent padding="none">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] items-end gap-3 p-4 sm:p-5">
            <div className="grid min-w-0 gap-2">
              <label
                className="text-sm font-medium"
                htmlFor={`${fieldId}-format`}
              >
                {m.outputFormat}
              </label>
              <select
                id={`${fieldId}-format`}
                className={selectClass}
                value={format}
                disabled={Boolean(job)}
                onChange={(event) =>
                  setFormat(event.currentTarget.value as Format)
                }
              >
                {Object.entries(formats).map(([value, { label }]) => (
                  <option value={value} key={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            {formats[format].lossy && (
              <div className="grid min-w-0 gap-2">
                <label
                  className="text-sm font-medium"
                  htmlFor={`${fieldId}-bitrate`}
                >
                  {m.bitrate}
                </label>
                <select
                  id={`${fieldId}-bitrate`}
                  className={selectClass}
                  value={effectiveBitrate}
                  disabled={Boolean(job)}
                  onChange={(event) =>
                    setBitrate(Number(event.currentTarget.value))
                  }
                >
                  {bitrates.map((value) => (
                    <option key={value} value={value}>
                      {`\u2066${number.format(value)} kbps\u2069`}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {job ? (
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
                disabled={!items.length}
                onClick={() => void convert()}
              >
                <ArrowLeftRight data-icon="inline-start" aria-hidden="true" />
                {m.convert}
              </Button>
            )}
          </div>

          {items.length > 0 && (
            <FileQueue
              items={items}
              job={job}
              notice={notice}
              messages={m}
              lang={lang}
              hasZip={outputs.length > 1}
              removeFile={removeFile}
              clearFiles={() => {
                setItems([])
                setNotice(null)
              }}
              downloadZip={() => void downloadZip()}
            />
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
