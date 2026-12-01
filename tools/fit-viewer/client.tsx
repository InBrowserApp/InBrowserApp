import { useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Activity, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { example } from "./example"
import type { mapFeatures, readFit } from "./fit"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

export default function Client({
  messages,
  lang,
}: Readonly<{ messages: Messages; lang: string }>) {
  const readId = useRef(0)
  const [source, setSource] = useState<{
    filename: string
    fit: Awaited<ReturnType<typeof readFit>>
    features: ReturnType<typeof mapFeatures>
    download: () => void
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
      const [buffer, { readFit, mapFeatures, exportGpx }] = await Promise.all([
        file
          ? file.arrayBuffer()
          : Uint8Array.from(atob(example), (byte) => byte.charCodeAt(0)).buffer,
        import("./fit"),
      ])
      const fit = await readFit(buffer)
      if (id !== readId.current) return
      const filename = file?.name ?? "harbor-loop.fit"
      const stem = filename.replace(/\.fit$/i, "") || "track"
      setSource({
        filename,
        fit,
        features: mapFeatures(fit.segments),
        download: () => {
          const xml = exportGpx(fit.segments, fit.name || stem)
          downloadBlob(
            new Blob([xml], { type: "application/gpx+xml" }),
            `${stem}.gpx`
          )
        },
      })
      setStatus(undefined)
    } catch {
      if (id === readId.current) setStatus("invalid")
    }
  }

  const fit = source?.fit
  const seconds = Math.round(fit?.duration ?? 0)
  const metrics = fit
    ? [
        [messages.gpsPoints, format.number.format(fit.gpsPoints)],
        [
          messages.distance,
          fit.distance === undefined
            ? undefined
            : format.distance.format(fit.distance / 1000),
        ],
        [
          messages.duration,
          fit.duration === undefined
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
          fit.heartRate === undefined
            ? undefined
            : messages.beats.replace(
                "{value}",
                format.number.format(fit.heartRate)
              ),
        ],
      ]
    : []

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.filename ?? ""}
        accept=".fit"
        formats=".fit"
        icon={Activity}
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
          {fit?.gpsPoints ? (
            <>
              <div className="flex justify-end">
                <Button
                  className="min-h-11 w-full sm:min-h-0 sm:w-auto"
                  onClick={source.download}
                  disabled={status === "loading"}
                >
                  <Download aria-hidden="true" />
                  {messages.download}
                </Button>
              </div>
              <OfflineMap messages={messages} features={source.features} />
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
