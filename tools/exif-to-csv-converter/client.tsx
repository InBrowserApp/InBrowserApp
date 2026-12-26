import { useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Camera, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Photo } from "./core/metadata"
import type english from "./messages/en.json"

export type Messages = typeof english

const example: Photo[] = [
  {
    filename: "portrait.jpg",
    size: 4182760,
    status: "found",
    captured: "2025-04-12 16:30:00",
    make: "Canon",
    model: "EOS R6",
    lens: "RF50mm F1.8 STM",
    exposure: 0.004,
    aperture: 2.8,
    ISO: 200,
    focal: 50,
    latitude: 48.8584,
    longitude: 2.2945,
  },
  {
    filename: "harbour.heic",
    size: 2890762,
    status: "found",
    captured: "2025-04-19 09:10:42",
    make: "Apple",
    model: "iPhone 15",
    exposure: 0.001,
    aperture: 1.6,
    ISO: 50,
    focal: 5.96,
    latitude: -33.8568,
    longitude: 151.2153,
  },
  { filename: "screenshot.png", size: 152090, status: "empty" },
]

// Some spreadsheets also split fields at semicolons or tabs on import.
function csvCell(value: string | number) {
  if (typeof value === "number") return value
  return value.replace(
    /(^|[;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
    "$1'"
  )
}

function Preview({ photos, m }: { photos: Photo[]; m: Messages }) {
  const [gps, setGps] = useState(false)
  const columns: (keyof Photo)[] = [
    "filename",
    "status",
    "captured",
    "make",
    "model",
    "lens",
    "exposure",
    "aperture",
    "ISO",
    "focal",
    "size",
  ]
  if (gps) columns.splice(2, 0, "latitude", "longitude")
  const headers = columns.map((key) => (key === "ISO" ? key : m[key]))
  const row = (photo: Photo) =>
    columns.map((key) =>
      key === "status" ? m[photo.status] : (photo[key] ?? "")
    )

  function download() {
    const csv = writeCsv(
      headers,
      photos.map((photo) => row(photo).map(csvCell))
    )
    downloadBlob(
      new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
      "photo-metadata.csv"
    )
  }

  return (
    <section className="grid min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm sm:min-h-8">
          <Checkbox
            checked={gps}
            onCheckedChange={(value) => setGps(value === true)}
          />
          {m.gps}
        </label>
        <Button
          className="min-h-11 w-full sm:min-h-0 sm:w-auto"
          onClick={download}
        >
          <Download aria-hidden="true" />
          {m.download}
        </Button>
      </div>
      <div
        className="max-h-96 overflow-auto rounded-lg border"
        role="region"
        aria-label={m.preview}
        // Allow keyboard scrolling of the wide preview.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        <table className="w-full text-start text-sm whitespace-nowrap">
          <thead className="sticky top-0 bg-muted">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-2 py-2 text-start font-medium"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {photos.slice(0, 50).map((photo, index) => (
              <tr key={index}>
                {row(photo).map((value, i) => (
                  <td
                    key={columns[i]}
                    className="max-w-64 truncate px-2 py-2 tabular-nums"
                    title={String(value)}
                  >
                    <bdi
                      dir={
                        typeof value === "number" || columns[i] === "captured"
                          ? "ltr"
                          : "auto"
                      }
                    >
                      {value}
                    </bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {photos.length > 50 && (
        <p className="text-sm text-muted-foreground">{m.limit}</p>
      )}
    </section>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [batch, setBatch] = useState<{
    name: string
    result?: Photo[] | "failed"
  }>()
  const { run, cancel } = useWorkerTask<File[], Photo[]>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )

  function read(files: File[]) {
    const name = `${m.batch} · ${files.length.toLocaleString(lang)}`
    setBatch({ name })
    run(
      files,
      (result) => setBatch({ name, result }),
      () => setBatch({ name, result: "failed" })
    )
  }
  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={batch?.name ?? ""}
        accept=".jpg,.jpeg,.heic,.png,.tif,.tiff,image/jpeg,image/heic,image/png,image/tiff"
        formats="JPEG · HEIC · PNG · TIFF"
        icon={Camera}
        labels={m}
        onFiles={read}
        example={{
          label: m.example,
          onClick: () => setBatch({ name: m.exampleName, result: example }),
        }}
      />
      {batch && (
        <>
          <div className="flex items-center justify-between gap-3">
            {!batch.result ? (
              <p role="status" className="text-sm text-muted-foreground">
                {m.reading}
              </p>
            ) : batch.result === "failed" ? (
              <p role="alert" className="text-sm text-destructive">
                {m.failed}
              </p>
            ) : (
              <h2 className="font-medium">{m.preview}</h2>
            )}
            <Button
              variant="outline"
              className="min-h-11 sm:min-h-0"
              onClick={() => {
                cancel()
                setBatch(undefined)
              }}
            >
              {batch.result ? m.clear : m.cancel}
            </Button>
          </div>
          {Array.isArray(batch.result) && (
            <Preview m={m} photos={batch.result} />
          )}
        </>
      )}
    </div>
  )
}
