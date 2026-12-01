import { useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Feature } from "geojson"

export type TrackFileViewerMessages = Readonly<{
  chooseFile: string
  changeFile: string
  dropHint: string
  privacy: string
  example: string
  map: string
  fit: string
  zoomIn: string
  zoomOut: string
  loading: string
  invalid: string
  noGps: string
  download: string
  gpsPoints: string
  distance: string
  duration: string
  heartRate: string
  beats: string
}>

type Result = Readonly<{
  gpsPoints: number
  distance?: number
  duration?: number
  heartRate?: number
  features: readonly Feature[]
  exportGpx: (filenameStem: string) => string
}>

export function TrackFileViewer({
  messages,
  lang,
  extension,
  icon,
  exampleName,
  load,
}: Readonly<{
  messages: TrackFileViewerMessages
  lang: string
  extension: string
  icon: typeof Download
  exampleName: string
  load: (file?: File) => Promise<Result>
}>) {
  const readId = useRef(0)
  const [source, setSource] = useState<{
    filename: string
    data: Result
  }>()
  const [status, setStatus] = useState<"loading" | "invalid">()
  const format = useMemo(
    () => ({
      number: new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }),
      distance: new Intl.NumberFormat(lang, {
        style: "unit",
        unit: "kilometer",
        maximumFractionDigits: 2,
      }),
      digits: new Intl.NumberFormat(lang, {
        minimumIntegerDigits: 2,
        useGrouping: false,
      }),
    }),
    [lang]
  )

  async function open(file?: File) {
    const id = ++readId.current
    setStatus("loading")
    try {
      const data = await load(file)
      if (id !== readId.current) return
      setSource({ filename: file?.name ?? exampleName, data })
      setStatus(undefined)
    } catch {
      if (id === readId.current) setStatus("invalid")
    }
  }

  function download(filename: string, result: Result) {
    const stem = filename.toLowerCase().endsWith(extension)
      ? filename.slice(0, -extension.length)
      : filename
    const name = stem || "track"
    const xml = result.exportGpx(name)
    downloadBlob(
      new Blob([xml], { type: "application/gpx+xml" }),
      `${name}.gpx`
    )
  }

  const data = source?.data
  const seconds = Math.round(data?.duration ?? 0)
  const metrics = data
    ? [
        [messages.gpsPoints, format.number.format(data.gpsPoints)],
        [
          messages.distance,
          data.distance === undefined
            ? undefined
            : format.distance.format(data.distance / 1000),
        ],
        [
          messages.duration,
          data.duration === undefined
            ? undefined
            : [
                Math.floor(seconds / 3600),
                Math.floor((seconds % 3600) / 60),
                seconds % 60,
              ]
                .map((part) => format.digits.format(part))
                .join(":"),
        ],
        [
          messages.heartRate,
          data.heartRate === undefined
            ? undefined
            : messages.beats.replace(
                "{value}",
                format.number.format(data.heartRate)
              ),
        ],
      ]
    : []

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.filename ?? ""}
        accept={extension}
        formats={extension}
        icon={icon}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => void open(),
        }}
        onFile={(file) => void open(file)}
      />
      {status && (
        <p
          role="status"
          className={
            status === "invalid"
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {messages[status]}
        </p>
      )}
      {source && (
        <>
          {data?.gpsPoints ? (
            <>
              <div className="flex justify-end">
                <Button
                  className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                  onClick={() => download(source.filename, source.data)}
                  disabled={status === "loading"}
                >
                  <Download aria-hidden="true" />
                  {messages.download}
                </Button>
              </div>
              <OfflineMap messages={messages} features={source.data.features} />
            </>
          ) : (
            <p role="status" className="text-sm text-muted-foreground">
              {messages.noGps}
            </p>
          )}
          <dl className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {metrics.map(([label, value]) =>
              value === undefined ? null : (
                <div
                  key={label}
                  className="min-w-0 rounded-lg border bg-card p-3"
                >
                  <dt className="text-sm wrap-anywhere text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-lg font-semibold tabular-nums">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              )
            )}
          </dl>
        </>
      )}
    </div>
  )
}
