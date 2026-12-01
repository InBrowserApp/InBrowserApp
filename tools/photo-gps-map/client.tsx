import { useEffect, useMemo, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Camera, Download, MapPin } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { cn } from "@workspace/ui/lib/utils"
import {
  photoLocationsGeoJson,
  readPhotoLocations,
  type PhotoBatch,
} from "./core/locations"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

type Props = Readonly<{ messages: Messages; lang: string }>
type BatchOutcome = PhotoBatch | "error"
type Selection = { files: File[]; outcome?: BatchOutcome } | "example"

const example: PhotoBatch = {
  photos: [
    { name: "Praça do Comércio.jpg", coordinates: [-9.1365, 38.7078] },
    { name: "Castelo de São Jorge.jpg", coordinates: [-9.1335, 38.7139] },
    { name: "Ponte 25 de Abril.jpg", coordinates: [-9.1781, 38.6898] },
  ],
  noGps: 0,
  unreadable: 0,
}

function PhotoPreview({ file }: { file: File }) {
  const url = useObjectUrl(file)
  const [failed, setFailed] = useState(false)
  // Some browsers can extract EXIF from HEIC or TIFF without displaying the image.
  if (!url || failed) return null
  return (
    <img
      src={url}
      alt=""
      onError={() => setFailed(true)}
      className="mx-auto max-h-40 w-full rounded-md bg-muted object-contain"
    />
  )
}

function BatchResult({
  batch,
  messages: m,
  lang,
}: Props & { batch: PhotoBatch }) {
  const [selected, setSelected] = useState<number>()
  const geojson = useMemo(
    () => photoLocationsGeoJson(batch.photos),
    [batch.photos]
  )
  const labels = useMemo(
    () => new Map(batch.photos.map(({ name }, index) => [index, name])),
    [batch.photos]
  )
  const active = selected === undefined ? undefined : batch.photos[selected]
  const count = new Intl.NumberFormat(lang)
  const degrees = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 7,
    useGrouping: false,
  })

  return (
    <section className="grid min-w-0 gap-3">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3">
        <dl
          className="flex flex-wrap items-start gap-x-5 gap-y-2 text-sm"
          role="status"
        >
          {(
            [
              [m.mapped, batch.photos.length],
              [m.noGps, batch.noGps],
              [m.unreadable, batch.unreadable],
            ] as const
          ).map(([label, number]) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-semibold tabular-nums">
                {count.format(number)}
              </dd>
            </div>
          ))}
        </dl>
        {batch.photos.length > 0 && (
          <Button
            className="min-h-11 w-full sm:min-h-0 sm:w-auto"
            onClick={() =>
              downloadBlob(
                new Blob([JSON.stringify(geojson)], {
                  type: "application/geo+json",
                }),
                "photo-locations.geojson"
              )
            }
          >
            <Download aria-hidden="true" />
            {m.download}
          </Button>
        )}
      </div>
      {batch.photos.length > 0 ? (
        <div className="grid min-w-0 items-start gap-3 md:grid-cols-[minmax(0,2fr)_minmax(13rem,1fr)]">
          <OfflineMap
            messages={m}
            features={geojson.features}
            labels={labels}
            selected={selected}
            onSelect={setSelected}
          />
          <Card className="min-w-0">
            <CardContent className="grid min-w-0 gap-3">
              <h2 className="font-semibold">{m.photos}</h2>
              <ul className="grid max-h-44 min-w-0 gap-1 overflow-y-auto px-1 py-1">
                {batch.photos.map(({ name }, index) => (
                  <li key={index} className="min-w-0">
                    <Button
                      onClick={() => setSelected(index)}
                      variant="ghost"
                      aria-pressed={selected === index}
                      className={cn(
                        "h-auto min-h-11 w-full min-w-0 justify-start gap-2 px-2 py-2 text-start whitespace-normal md:min-h-9",
                        selected === index && "bg-accent text-accent-foreground"
                      )}
                    >
                      <MapPin aria-hidden="true" />
                      <bdi className="min-w-0 wrap-anywhere">{name}</bdi>
                    </Button>
                  </li>
                ))}
              </ul>
              {active && (
                <div className="grid gap-3 border-t pt-3">
                  <h3 className="text-sm font-medium wrap-anywhere">
                    <bdi>{active.name}</bdi>
                  </h3>
                  <dl
                    className="flex flex-wrap gap-x-5 gap-y-2 text-sm"
                    aria-live="polite"
                  >
                    <div>
                      <dt className="text-muted-foreground">{m.latitude}</dt>
                      <dd dir="ltr" className="tabular-nums">
                        {degrees.format(active.coordinates[1])}°
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">{m.longitude}</dt>
                      <dd dir="ltr" className="tabular-nums">
                        {degrees.format(active.coordinates[0])}°
                      </dd>
                    </div>
                  </dl>
                  {active.file && (
                    <PhotoPreview key={selected} file={active.file} />
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <p className="rounded-lg border bg-muted/25 p-4 text-sm text-muted-foreground">
          {m.nothing}
        </p>
      )}
    </section>
  )
}

export default function Client({ messages: m, lang }: Props) {
  const [selection, setSelection] = useState<Selection>()
  const files = selection === "example" ? undefined : selection?.files
  const outcome = selection === "example" ? example : selection?.outcome

  useEffect(() => {
    if (!files) return
    const controller = new AbortController()
    const { signal } = controller
    function finish(outcome: BatchOutcome) {
      if (signal.aborted) return
      setSelection((current) =>
        current && current !== "example" && current.files === files
          ? { files, outcome }
          : current
      )
    }
    void readPhotoLocations(files, signal).then(finish, () => finish("error"))
    return () => controller.abort()
  }, [files])

  const number = new Intl.NumberFormat(lang)

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={
          files
            ? `${m.batch} · ${number.format(files.length)}`
            : selection === "example"
              ? m.exampleName
              : ""
        }
        accept=".jpg,.jpeg,.heic,.png,.tif,.tiff,image/jpeg,image/heic,image/png,image/tiff"
        formats="JPEG · HEIC · PNG · TIFF"
        icon={Camera}
        labels={m}
        onFiles={(files) => setSelection({ files })}
        example={{ label: m.example, onClick: () => setSelection("example") }}
      />
      {outcome === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {m.readError}
        </p>
      )}
      {files && !outcome && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {outcome && outcome !== "error" && (
        <BatchResult batch={outcome} messages={m} lang={lang} />
      )}
    </div>
  )
}
