import { useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ImageIcon } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { StitchPreview } from "./components/preview"
import { ScreenshotQueue } from "./components/queue"
import {
  findOverlap,
  maxOverlap,
  stitchRegions,
  type Trim,
} from "./core/stitch"
import { exportStitch, readScreenshot, type Screenshot } from "./images"
import type { Messages } from "./messages"

const initialTrim = { top: 0, bottom: 0 }
const bounded = (value: number, max: number) =>
  Math.round(Math.min(max, Math.max(0, value)))

export default function ScreenshotStitcher({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [screenshots, setScreenshots] = useState<Screenshot[]>([])
  const [pending, setPending] = useState(0)
  const [loadFailed, setLoadFailed] = useState(false)
  const [trim, setTrim] = useState<Trim>(initialTrim)
  const [userOverlaps, setUserOverlaps] = useState<Record<string, number>>({})
  const [exportStatus, setExportStatus] = useState<
    "idle" | "exporting" | "failed"
  >("idle")
  const nextId = useRef(1)
  const incoming = useRef(Promise.resolve())

  const sameWidth = screenshots.every(
    (shot) => shot.width === screenshots[0]!.width
  )
  const maxTrim = screenshots.length
    ? Math.min(...screenshots.map(({ height }) => height)) - 1
    : 0
  const safeTrim = useMemo(() => {
    const top = bounded(trim.top, maxTrim)
    return { top, bottom: bounded(trim.bottom, maxTrim - top) }
  }, [trim, maxTrim])
  const ready = screenshots.length >= 2 && sameWidth
  const matches = useMemo(
    () =>
      ready
        ? screenshots.slice(1).map((shot, index) => {
            const previous = screenshots[index]!
            return {
              key: `${previous.id}-${shot.id}`,
              max: maxOverlap(previous, shot, safeTrim),
              amount: findOverlap(
                previous.strip,
                shot.strip,
                safeTrim,
                previous.png && shot.png
              ),
            }
          })
        : [],
    [ready, screenshots, safeTrim]
  )

  const overlaps = matches.map(({ key, max, amount }) => ({
    max,
    amount: bounded(userOverlaps[key] ?? amount ?? 0, max),
    review: amount === null && userOverlaps[key] === undefined,
  }))
  const slices = ready
    ? stitchRegions(
        screenshots,
        overlaps.map(({ amount }) => amount),
        safeTrim
      )
        .map((region, index) => ({
          screenshot: screenshots[index]!,
          ...region,
        }))
        .filter(({ height }) => height > 0)
    : []
  const height = slices.reduce((total, slice) => total + slice.height, 0)

  function add(files: File[]) {
    setPending((value) => value + 1)
    incoming.current = incoming.current.then(async () => {
      const added: Screenshot[] = []
      for (const file of files) {
        try {
          added.push(await readScreenshot(file, nextId.current++))
        } catch {
          // Keep the usable screenshots from the same selection.
        }
      }
      setScreenshots((previous) => [...previous, ...added])
      setLoadFailed(added.length !== files.length)
      setPending((value) => value - 1)
    })
  }

  function move(index: number, offset: number) {
    setScreenshots((previous) => {
      const reordered = [...previous]
      const [moved] = reordered.splice(index, 1)
      reordered.splice(index + offset, 0, moved!)
      return reordered
    })
  }

  function setOverlap(index: number, overlap: number) {
    const { key, max } = matches[index - 1]!
    setUserOverlaps((previous) => ({
      ...previous,
      [key]: bounded(overlap, max),
    }))
  }

  function changeTrim(side: keyof Trim, value: number) {
    const other = side === "top" ? safeTrim.bottom : safeTrim.top
    const next = bounded(value, maxTrim - other)
    if (next === safeTrim[side]) return
    setTrim({ ...safeTrim, [side]: next })
    setUserOverlaps({})
  }

  async function download() {
    setExportStatus("exporting")
    try {
      downloadBlob(
        await exportStitch(slices, height),
        "stitched-screenshot.png"
      )
      setExportStatus("idle")
    } catch {
      setExportStatus("failed")
    }
  }

  const number = new Intl.NumberFormat(lang)
  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={
          screenshots.length
            ? m.sourceCount.replace(
                "{count}",
                number.format(screenshots.length)
              )
            : ""
        }
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        formats="JPG · PNG · WebP"
        labels={m}
        icon={ImageIcon}
        onFiles={add}
      />
      {pending > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.opening}
        </p>
      )}
      {loadFailed && (
        <p role="alert" className="text-sm text-destructive">
          {m.loadError}
        </p>
      )}
      {screenshots.length === 1 && (
        <p className="text-sm text-muted-foreground">{m.addMore}</p>
      )}
      {!sameWidth && (
        <p role="alert" className="text-sm text-destructive">
          {m.widthError}
        </p>
      )}
      {screenshots.length > 0 && (
        <div
          className={
            ready
              ? "grid items-start gap-4 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]"
              : ""
          }
        >
          <ScreenshotQueue
            screenshots={screenshots}
            showWidths={!sameWidth}
            overlaps={overlaps}
            messages={m}
            onMove={move}
            onRemove={(index) =>
              setScreenshots((previous) =>
                previous.filter((_, at) => at !== index)
              )
            }
            onOverlap={setOverlap}
            trim={safeTrim}
            maxTrim={maxTrim}
            onTrim={changeTrim}
            onResetOverlaps={
              matches.some(({ key }) => userOverlaps[key] !== undefined)
                ? () => setUserOverlaps({})
                : undefined
            }
          />
          {ready && (
            <StitchPreview
              slices={slices}
              height={height}
              exporting={exportStatus === "exporting"}
              failed={exportStatus === "failed"}
              messages={m}
              lang={lang}
              image={() => exportStitch(slices, height)}
              onExport={() => void download()}
            />
          )}
        </div>
      )}
    </div>
  )
}
