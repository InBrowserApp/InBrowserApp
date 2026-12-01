import { useEffect, useId, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, Route, Scissors, Shield } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  exportGpx,
  mapFeatures,
  readPaths,
  trimPath,
  type Path,
} from "./core/gpx"
import { example } from "./example"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

type ToolProps = Readonly<{ messages: Messages; lang: string }>
type Source = { paths: Path[]; name: string; key: number; example: boolean }

function DistanceField({
  label,
  value,
  unit,
  onChange,
  focusOnMount,
}: Readonly<{
  label: string
  value: string
  unit: string
  onChange: (value: string) => void
  focusOnMount?: boolean
}>) {
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (focusOnMount) input.current?.focus()
  }, [focusOnMount])

  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      <span>
        {label}{" "}
        <bdi className="font-normal text-muted-foreground">({unit})</bdi>
      </span>
      <Input
        ref={input}
        className="min-h-11 sm:min-h-0"
        type="number"
        min="0"
        step="any"
        dir="ltr"
        value={value}
        onChange={(event) => {
          const input = event.currentTarget
          onChange(input.valueAsNumber < 0 ? "0" : input.value)
        }}
      />
    </label>
  )
}

function Editor({ messages, lang, source }: ToolProps & { source: Source }) {
  const pathId = useId()
  const [active, setActive] = useState(0)
  const [start, setStart] = useState("0")
  const [end, setEnd] = useState("0")
  const [removeTime, setRemoveTime] = useState(true)
  const [removeElevation, setRemoveElevation] = useState(false)
  const path = source.paths[active]!
  const trim = useMemo(
    () => trimPath(path, Number(start), Number(end)),
    [path, start, end]
  )
  const features = useMemo(() => mapFeatures(trim), [trim])
  const labels = useMemo(
    () =>
      new Map([
        [trim.segments.length, messages.keptStart],
        [trim.segments.length + 1, messages.keptEnd],
      ]),
    [messages, trim.segments.length]
  )
  const formatter = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 3,
  })
  const number = new Intl.NumberFormat(lang)

  function download() {
    const xml = exportGpx(trim, { removeTime, removeElevation })
    downloadBlob(
      new Blob([xml], { type: "application/gpx+xml" }),
      "trimmed.gpx"
    )
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(17rem,1fr)_minmax(0,2fr)]">
      <Card className="min-w-0">
        <CardContent className="grid gap-5">
          {source.paths.length > 1 && (
            <div className="grid min-w-0 gap-1.5">
              <label htmlFor={pathId} className="text-sm font-medium">
                {messages.path}
              </label>
              <select
                id={pathId}
                className="min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"
                value={active}
                onChange={(event) => {
                  setActive(Number(event.target.value))
                  setStart("0")
                  setEnd("0")
                }}
              >
                {source.paths.map(({ kind, name }, index) => (
                  <option key={index} value={index} dir="auto">
                    {name ||
                      messages[kind].replace(
                        "{number}",
                        number.format(index + 1)
                      )}
                  </option>
                ))}
              </select>
            </div>
          )}
          <fieldset className="grid min-w-0 gap-2">
            <legend className="mb-2 text-sm font-semibold">
              <span className="flex items-center gap-2">
                <Scissors
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                {messages.trim}
              </span>
            </legend>
            <div className="grid grid-cols-2 gap-3">
              <DistanceField
                label={messages.start}
                unit={messages.meters}
                value={start}
                onChange={setStart}
                focusOnMount={source.example}
              />
              <DistanceField
                label={messages.end}
                unit={messages.meters}
                value={end}
                onChange={setEnd}
              />
            </div>
            <p className="text-xs text-muted-foreground">{messages.trimHint}</p>
          </fieldset>
          <fieldset className="grid min-w-0 gap-2 border-t pt-3">
            <legend className="sr-only">{messages.privacyOptions}</legend>
            <p
              className="flex items-center gap-2 text-sm font-semibold"
              aria-hidden="true"
            >
              <Shield
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              {messages.privacyOptions}
            </p>
            <label className="flex cursor-pointer items-start gap-2 text-sm">
              <input
                className="mt-0.5 size-4 shrink-0 accent-primary"
                type="checkbox"
                checked={removeTime}
                onChange={(event) => setRemoveTime(event.target.checked)}
              />
              {messages.removeTime}
            </label>
            <label className="flex cursor-pointer items-start gap-2 text-sm">
              <input
                className="mt-0.5 size-4 shrink-0 accent-primary"
                type="checkbox"
                checked={removeElevation}
                onChange={(event) => setRemoveElevation(event.target.checked)}
              />
              {messages.removeElevation}
            </label>
            <p className="text-xs text-muted-foreground">{messages.included}</p>
          </fieldset>
        </CardContent>
      </Card>
      <div className="grid min-w-0 gap-3">
        <OfflineMap messages={messages} features={features} labels={labels} />
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3">
          <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <div>
              <dt className="text-muted-foreground">{messages.remaining}</dt>
              <dd className="text-lg font-semibold tabular-nums">
                <bdi>{formatter.format(trim.distance / 1000)}</bdi>
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{messages.original}</dt>
              <dd className="tabular-nums">
                <bdi>{formatter.format(path.distance / 1000)}</bdi>
              </dd>
            </div>
          </dl>
          <Button
            className="min-h-11 w-full sm:min-h-0 sm:w-auto"
            disabled={!trim.distance}
            onClick={download}
          >
            <Download aria-hidden="true" />
            {messages.download}
          </Button>
          {!trim.distance && (
            <p
              role="status"
              className="basis-full text-sm text-muted-foreground"
            >
              {messages.tooMuch}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Client({ messages, lang }: ToolProps) {
  const readId = useRef(0)
  const [source, setSource] = useState<Source>()
  const [error, setError] = useState<"invalid" | "noTrack">()

  async function open(input: File | string, name: string) {
    const id = ++readId.current
    try {
      const text = typeof input === "string" ? input : await input.text()
      if (id !== readId.current) return
      const paths = readPaths(text)
      if (paths.length) {
        setSource({ paths, name, key: id, example: typeof input === "string" })
        setError(undefined)
      } else {
        setError("noTrack")
      }
    } catch {
      if (id === readId.current) setError("invalid")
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
        example={{
          label: messages.example,
          onClick: () => void open(example, "harbor-loop.gpx"),
        }}
        onFile={(file) => void open(file, file.name)}
      />
      {error && (
        <p className="text-sm text-destructive" role="status">
          {messages[error]}
        </p>
      )}
      {source && (
        <Editor
          key={source.key}
          messages={messages}
          lang={lang}
          source={source}
        />
      )}
    </div>
  )
}
