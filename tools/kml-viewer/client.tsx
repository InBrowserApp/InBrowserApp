import { useMemo, useRef, useState } from "react"
import { FeatureInspector } from "@workspace/ui/components/tool/feature-inspector"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Layers } from "@workspace/ui/icons"
import { example } from "./example"
import { openFile, readFeatures } from "./read"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const latest = useRef(0)
  const [filename, setFilename] = useState("")
  const [selected, setSelected] = useState(0)
  const [result, setResult] = useState<
    ReturnType<typeof readFeatures> | "loading" | "invalid"
  >()

  const labels = useMemo(() => {
    const names = new Map<number, string>()
    if (Array.isArray(result)) {
      result.forEach(({ properties }, index) => {
        if (typeof properties?.name === "string")
          names.set(index, properties.name)
      })
    }
    return names
  }, [result])

  async function open(file?: File) {
    const id = ++latest.current
    setFilename(file?.name ?? "san-francisco.kml")
    setSelected(0)
    setResult("loading")
    try {
      const features = file ? await openFile(file) : readFeatures(example)
      if (id === latest.current) setResult(features)
    } catch {
      if (id === latest.current) setResult("invalid")
    }
  }

  return (
    <section data-tool="kml-viewer" className="grid min-w-0 gap-4">
      <FileDropPicker
        name={filename}
        compactName
        icon={Layers}
        accept=".kml,.kmz,application/vnd.google-earth.kml+xml,application/vnd.google-earth.kmz"
        formats="KML · KMZ"
        labels={{ chooseFile: m.open, changeFile: m.open, dropHint: m.drop }}
        example={{ label: m.example, onClick: () => void open() }}
        onFile={(file) => void open(file)}
      />
      {result === "loading" && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      )}
      {result === "invalid" && (
        <p role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {Array.isArray(result) &&
        (result.length ? (
          <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(14rem,1fr)]">
            <OfflineMap
              messages={m}
              features={result}
              selected={selected}
              onSelect={setSelected}
              labels={labels}
            />
            <FeatureInspector
              messages={m}
              lang={lang}
              features={result}
              selected={selected}
              onSelect={setSelected}
            />
          </div>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {m.noGeometry}
          </p>
        ))}
    </section>
  )
}
