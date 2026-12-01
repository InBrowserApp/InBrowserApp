import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Layers } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { asGeoJson, type Conversion } from "./core/convert"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }

type Source = File[] | "example"
type Props = Readonly<{ messages: Messages; lang: string }>

const selectStyle =
  "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"

export default function Client({ messages, lang }: Props) {
  const [source, setSource] = useState<Source>()
  const [result, setResult] = useState<Conversion>()
  const [selected, setSelected] = useState(0)
  const downloadButton = useRef<HTMLButtonElement>(null)
  const running = useRef<Worker | null>(null)

  useEffect(() => {
    if (!source) return
    const worker = new Worker(
      new URL("./converter.worker.ts", import.meta.url),
      {
        type: "module",
      }
    )
    running.current = worker
    function finish(data: Conversion) {
      if (running.current !== worker) return
      running.current = null
      worker.terminate()
      setResult(data)
    }

    worker.onmessage = ({ data }: MessageEvent<Conversion>) => finish(data)
    worker.onerror = (event) => {
      event.preventDefault()
      finish({ kind: "error", error: "invalid" })
    }
    worker.postMessage(source)
    return () => {
      if (running.current === worker) running.current = null
      worker.terminate()
    }
  }, [source])

  useEffect(() => {
    if (source === "example" && result?.kind === "shapefile") {
      downloadButton.current?.focus()
    }
  }, [source, result])

  function open(input: Source) {
    running.current?.terminate()
    running.current = null
    setSelected(0)
    setResult(undefined)
    setSource(input === "example" ? input : [...input])
  }

  const layer =
    result?.kind === "geojson"
      ? result.layers[selected]
      : result?.kind === "shapefile"
        ? result.layer
        : undefined
  const canMap = layer?.placement === "exact" || layer?.placement === "assumed"
  const shapefile = result?.kind === "shapefile"
  const name =
    source === "example"
      ? "bay-example.geojson"
      : new Intl.ListFormat(lang).format(source?.map((file) => file.name) ?? [])

  function download() {
    if (result?.kind === "shapefile") {
      const file = new Blob([result.zip], { type: "application/zip" })
      downloadBlob(file, `${result.layer.name}.zip`)
    } else if (layer && layer.placement !== "unmapped") {
      const file = new Blob([asGeoJson(layer)], {
        type: "application/geo+json",
      })
      const stem = layer.name.split(/[\\/]/).at(-1)!
      downloadBlob(file, `${stem}.geojson`)
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={name}
        accept=".zip,.shp,.shx,.dbf,.prj,.cpg,.geojson,.json"
        formats=".zip, .shp, .geojson"
        icon={Layers}
        labels={messages}
        example={{ label: messages.example, onClick: () => open("example") }}
        onFiles={open}
      />
      {source && !result && (
        <p role="status" className="text-sm text-muted-foreground">
          {messages.reading}
        </p>
      )}
      {result?.kind === "error" && (
        <p role="status" className="text-sm text-destructive">
          {messages[result.error]}
        </p>
      )}
      {result?.kind === "geojson" && result.layers.length > 1 && (
        <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:max-w-80">
          {messages.layer}
          <select
            className={selectStyle}
            value={selected}
            onChange={(event) => setSelected(Number(event.currentTarget.value))}
          >
            {result.layers.map((item, index) => (
              <option key={index} value={index} dir="auto">
                {item.name}
              </option>
            ))}
          </select>
        </label>
      )}
      {layer && (
        <div className="grid min-w-0 gap-3">
          {canMap && (
            <OfflineMap features={layer.features} messages={messages} />
          )}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-4">
            <div className="grid min-w-0 gap-1">
              <p className="font-medium wrap-anywhere">
                <bdi>{layer.name}</bdi>
              </p>
              <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 text-sm text-muted-foreground">
                <dt>{messages.features}</dt>
                <dd className="tabular-nums">
                  {new Intl.NumberFormat(lang).format(layer.features.length)}
                </dd>
                {result?.kind === "shapefile" && result.skipped > 0 && (
                  <>
                    <dt>{messages.skipped}</dt>
                    <dd className="tabular-nums">
                      {new Intl.NumberFormat(lang).format(result.skipped)}
                    </dd>
                  </>
                )}
              </dl>
            </div>
            <Button
              ref={downloadButton}
              onClick={download}
              disabled={layer.placement === "unmapped"}
              className="min-h-11 w-full sm:min-h-0 sm:w-auto"
            >
              <Download aria-hidden="true" />
              {shapefile
                ? messages.downloadShapefile
                : messages.downloadGeojson}
            </Button>
            {layer.placement !== "exact" && (
              <p
                role="status"
                className="basis-full text-sm text-muted-foreground"
              >
                {layer.placement === "assumed"
                  ? messages.assumedCrs
                  : messages[layer.placement]}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
