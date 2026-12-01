import { OfflineMap } from "./offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Feature, Geometry } from "geojson"

type Labels = Readonly<
  Record<"features" | "preview" | "map" | "fit" | "zoomIn" | "zoomOut", string>
>

export function VectorConversionResult({
  name,
  preview,
  count,
  messages: m,
  lang,
  downloadLabel,
  output,
  extension,
}: {
  name: string
  preview: readonly Feature<Geometry>[]
  count: number
  messages: Labels
  lang: string
  downloadLabel: string
  output: Blob
  extension: string
}) {
  const number = new Intl.NumberFormat(lang)
  return (
    <>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-4">
        <div className="grid min-w-0 gap-1">
          <p className="font-medium wrap-anywhere">
            <bdi>{name}</bdi>
          </p>
          <dl className="flex flex-wrap gap-x-2 text-sm text-muted-foreground">
            <dt>{m.features}</dt>
            <dd className="tabular-nums">{number.format(count)}</dd>
          </dl>
        </div>
        <Button
          className="min-h-11 w-full sm:min-h-0 sm:w-auto"
          onClick={() => {
            const stem = name.replace(/[\\/:]/g, "_") || "features"
            downloadBlob(output, `${stem}.${extension}`)
          }}
        >
          <Download aria-hidden="true" />
          {downloadLabel}
        </Button>
        {preview.length > 0 && count > preview.length && (
          <p className="basis-full text-sm text-muted-foreground">
            {m.preview
              .replace("{shown}", number.format(preview.length))
              .replace("{total}", number.format(count))}
          </p>
        )}
      </div>
      {preview.length > 0 && <OfflineMap features={preview} messages={m} />}
    </>
  )
}
