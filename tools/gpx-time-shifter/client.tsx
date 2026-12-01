import { useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Clock3, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { example, exampleName } from "./example"
import type { Unit } from "./instant"
import type english from "./messages/en.json"
import type { Adjustment, Track } from "./shift"

export type Messages = { readonly [Key in keyof typeof english]: string }

type Loaded = {
  track: Track
  api: typeof import("./shift")
  endpoints: { label: "first" | "last"; ticks: bigint; original: string }[]
}
type Result = Loaded | "invalid" | "invalidTime" | "empty"
const unitNames = ["seconds", "minutes", "hours", "days"] as const
const selectClass =
  "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const [mode, setMode] = useState<Adjustment["mode"]>("offset")
  const [offset, setOffset] = useState("0")
  const [unit, setUnit] = useState<Unit>("minutes")
  const [anchor, setAnchor] = useState("")
  const token = useRef(0)
  const helpId = useId()
  const loaded = typeof result === "object" ? result : undefined
  const correction = loaded?.api.correction(
    loaded.track,
    mode === "offset" ? { mode, offset, unit } : { mode, anchor }
  )
  const adjusted = typeof correction === "object" ? correction : undefined
  const error = typeof correction === "string" ? m[correction] : ""

  async function open(file?: File) {
    const current = ++token.current
    setName(file?.name ?? exampleName)
    setResult(undefined)
    try {
      const [api, { formatUtc }, xml] = await Promise.all([
        import("./shift"),
        import("./instant"),
        file
          ? import("@workspace/geospatial/gpx").then(({ readGpxFile }) =>
              readGpxFile(file)
            )
          : example,
      ])
      if (current !== token.current) return
      try {
        const track = api.readTrack(xml)
        const first = track.times[0]!.ticks
        const original = formatUtc(first, track.precision)
        const endpoints: Loaded["endpoints"] = [
          { label: "first", ticks: first, original },
        ]
        if (track.times.length > 1) {
          const last = track.times.at(-1)!.ticks
          endpoints.push({
            label: "last",
            ticks: last,
            original: formatUtc(last, track.precision),
          })
        }
        setOffset("0")
        setAnchor(original.slice(0, -1).replace("T", " "))
        setResult({ track, api, endpoints })
      } catch (cause) {
        setResult(cause instanceof api.TrackTimeError ? cause.kind : "invalid")
      }
    } catch {
      if (current === token.current) setResult("invalid")
    }
  }

  return (
    <section data-tool="gpx-time-shifter" className="grid min-w-0 gap-4">
      <FileDropPicker
        name={name}
        accept=".gpx,application/gpx+xml"
        formats=".gpx"
        icon={Clock3}
        labels={m}
        example={{ label: m.example, onClick: () => void open() }}
        onFile={(file) => void open(file)}
      />
      {name && result === undefined && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" /> {m.reading}
        </p>
      )}
      {typeof result === "string" && (
        <Alert variant="destructive" role="alert">
          <AlertDescription>{m[result]}</AlertDescription>
        </Alert>
      )}
      {loaded && (
        <>
          <div className="grid min-w-0 gap-4 rounded-lg border bg-card p-4">
            <div className="grid items-start gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                {m.method}
                <select
                  value={mode}
                  onChange={(event) =>
                    setMode(event.currentTarget.value as Adjustment["mode"])
                  }
                  className={selectClass}
                >
                  <option value="offset">{m.offsetMode}</option>
                  <option value="anchor">{m.anchorMode}</option>
                </select>
              </label>
              <div className="grid min-w-0 gap-1.5">
                {mode === "offset" ? (
                  <div className="grid grid-cols-2 gap-2">
                    <label className="grid gap-1.5 text-sm font-medium">
                      {m.offset}
                      <Input
                        dir="ltr"
                        inputMode="decimal"
                        className="h-11 sm:h-9"
                        aria-describedby={helpId}
                        aria-invalid={Boolean(error)}
                        value={offset}
                        onChange={(event) =>
                          setOffset(event.currentTarget.value)
                        }
                      />
                    </label>
                    <label className="grid gap-1.5 text-sm font-medium">
                      {m.unit}
                      <select
                        value={unit}
                        className={selectClass}
                        onChange={(event) =>
                          setUnit(event.currentTarget.value as Unit)
                        }
                      >
                        {unitNames.map((key) => (
                          <option key={key} value={key}>
                            {m[key]}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                ) : (
                  <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                    {m.anchor}
                    <Input
                      placeholder="2026-04-12 09:00:00"
                      autoComplete="off"
                      spellCheck={false}
                      dir="ltr"
                      className="h-11 min-w-0 sm:h-9"
                      aria-describedby={helpId}
                      aria-invalid={Boolean(error)}
                      value={anchor}
                      onChange={(event) => setAnchor(event.currentTarget.value)}
                    />
                  </label>
                )}
                <p id={helpId} className="text-sm text-muted-foreground">
                  {mode === "offset" ? m.offsetHelp : m.anchorHelp}
                </p>
                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <dl className="grid gap-1 text-sm">
                <dt className="text-muted-foreground">{m.count}</dt>
                <dd className="font-medium tabular-nums">
                  {new Intl.NumberFormat(lang).format(
                    loaded.track.times.length
                  )}
                </dd>
              </dl>
              <Button
                className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                disabled={!adjusted}
                onClick={() => {
                  if (!adjusted) return
                  const stem = name.replace(/\.gpx$/i, "") || "track"
                  downloadBlob(
                    new Blob(
                      [loaded.api.writeShifted(loaded.track, adjusted)],
                      {
                        type: "application/gpx+xml;charset=utf-8",
                      }
                    ),
                    `${stem}-corrected.gpx`
                  )
                }}
              >
                <Download aria-hidden="true" /> {m.download}
              </Button>
            </div>
          </div>
          <div className="grid min-w-0 gap-2">
            <h2 className="font-semibold">{m.preview}</h2>
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              {loaded.endpoints.map(({ label, ticks, original }) => (
                <div
                  key={label}
                  className="grid min-w-0 gap-2 rounded-lg border bg-card p-3"
                >
                  <h3 className="text-sm font-medium">{m[label]}</h3>
                  <dl className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                    <dt className="text-muted-foreground">{m.original}</dt>
                    <dd className="min-w-0 font-mono text-xs leading-5 wrap-anywhere">
                      <bdi>{original}</bdi>
                    </dd>
                    <dt className="text-muted-foreground">{m.adjusted}</dt>
                    <dd className="min-w-0 font-mono text-xs leading-5 wrap-anywhere">
                      <bdi>{adjusted?.format(ticks) ?? "—"}</bdi>
                    </dd>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
