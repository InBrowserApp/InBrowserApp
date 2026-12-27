import { useId, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, Route } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readGpxFile } from "@workspace/geospatial/gpx"
import { readTrack, exportGpx, preview } from "./core/gpx"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { messages: Messages; lang: string }
type Source = { name: string; track: ReturnType<typeof readTrack>; key: number }
const button = "h-auto min-h-10 max-w-full whitespace-normal"

function Editor({
  messages: m,
  lang,
  source: { track, name },
}: Props & { source: Source }) {
  const id = useId()
  const [input, setInput] = useState(
    String(Math.max(track.minimum, Math.min(5000, Math.floor(track.total / 2))))
  )
  const [original, setOriginal] = useState(false)
  const limit = Number(input)
  const valid = Number.isSafeInteger(limit) && limit >= track.minimum
  const before = useMemo(() => preview(track, track.total), [track])
  const after = useMemo(
    () => (valid && limit < track.total ? preview(track, limit) : before),
    [track, before, valid, limit]
  )
  const number = new Intl.NumberFormat(lang)
  const distance = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 3,
  })
  const showingOriginal = original || !valid
  function download() {
    const blob = new Blob([exportGpx(track, limit)], {
      type: "application/gpx+xml",
    })
    downloadBlob(blob, name.replace(/\.gpx$/i, "") + "-simplified.gpx")
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(18rem,1fr)_minmax(0,1.6fr)]">
      <div className="grid min-w-0 gap-4 rounded-xl border p-4">
        <div className="grid gap-1.5">
          <Label className="leading-snug" htmlFor={id}>
            {m.limit}
          </Label>
          <Input
            id={id}
            type="number"
            inputMode="numeric"
            min={track.minimum}
            step={1}
            dir="ltr"
            className="h-11 md:text-base"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              setOriginal(false)
            }}
            aria-invalid={!valid}
            aria-describedby={id + "hint"}
          />
          <p
            id={id + "hint"}
            className={
              valid
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {valid
              ? m.hint
              : m.minimum.replace("{min}", number.format(track.minimum))}
          </p>
        </div>
        <div role="status" className="grid gap-3">
          <table className="w-full text-start text-sm tabular-nums max-sm:text-[13px]">
            <thead>
              <tr>
                <td />
                {(["original", "simplified"] as const).map((k) => (
                  <th
                    key={k}
                    scope="col"
                    className="ps-1.5 pb-2 text-end font-semibold [overflow-wrap:normal]"
                  >
                    {m[k]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(["points", "distance"] as const).map((k) => (
                <tr key={k} className="border-t">
                  <th
                    scope="row"
                    className="py-2 text-start font-normal text-muted-foreground"
                  >
                    {m[k]}
                  </th>
                  {[before, valid ? after : null].map((v, i) => (
                    <td key={i} className="ps-1.5 text-end">
                      <bdi>
                        {v
                          ? k === "points"
                            ? number.format(v.count)
                            : distance.format(v.distance / 1000)
                          : "—"}
                      </bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {valid && limit >= track.total && (
            <p className="text-sm">{m.unchanged}</p>
          )}
        </div>
        <Button
          className={button}
          onClick={download}
          disabled={!valid || limit >= track.total}
        >
          <Download aria-hidden="true" />
          {m.download}
        </Button>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
      <div className="grid min-w-0 gap-3">
        <div
          role="group"
          aria-label={m.compare}
          className="flex flex-wrap gap-2"
        >
          {(["original", "simplified"] as const).map((k) => {
            const active = showingOriginal === (k === "original")
            return (
              <Button
                key={k}
                className={button}
                variant={active ? "default" : "outline"}
                size="sm"
                aria-pressed={active}
                disabled={!valid && k === "simplified"}
                onClick={() => setOriginal(k === "original")}
              >
                {m[k]}
              </Button>
            )
          })}
        </div>
        <OfflineMap
          messages={m}
          features={(showingOriginal ? before : after).features}
          preserveView
          wrapLand
        />
      </div>
    </div>
  )
}

export default function Client({ messages, lang }: Props) {
  const request = useRef(0)
  const [source, setSource] = useState<Source>()
  const [status, setStatus] = useState<"busy" | "invalid" | "empty" | "short">()
  async function open(file?: File) {
    const key = ++request.current
    setStatus("busy")
    try {
      const text = file ? await readGpxFile(file) : example
      if (key !== request.current) return
      const track = readTrack(text)
      if (track.total === track.minimum) {
        setStatus(track.total ? "short" : "empty")
        return
      }
      setSource({ track, key, name: file?.name ?? "loop.gpx" })
      setStatus(undefined)
    } catch {
      if (key === request.current) setStatus("invalid")
    }
  }
  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".gpx,application/gpx+xml"
        formats=".gpx"
        icon={Route}
        labels={messages}
        example={{ label: messages.example, onClick: () => void open() }}
        onFile={(file) => void open(file)}
      />
      {status && (
        <p
          role={status === "busy" ? "status" : "alert"}
          className={status === "busy" ? "text-sm" : "text-sm text-destructive"}
        >
          {messages[status]}
        </p>
      )}
      {source && (
        <Editor
          key={source.key}
          source={source}
          messages={messages}
          lang={lang}
        />
      )}
    </div>
  )
}
