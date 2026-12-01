import { useRef, type RefObject, type ComponentProps } from "react"
import {
  download,
  newSketch,
  readSketch,
  serializeSketch,
  type Sketch,
} from "./document"
import { exportPage, type ImageFormat } from "./export-page"
import { readJavaSketch } from "./java-sketch"
import { readGsp4 } from "./gsp4"
import { DocumentBar } from "./toolbar"

type Props = Omit<
  ComponentProps<typeof DocumentBar>,
  "onNew" | "onOpen" | "onSave" | "onExport"
> & {
  project: Sketch
  svg: RefObject<SVGSVGElement | null>
  replaceSketch: (project: Sketch) => void
  setNotice: (notice: string) => void
}

export function SketchFileControls({
  project,
  messages,
  svg,
  replaceSketch,
  setNotice,
  ...viewControls
}: Props) {
  const file = useRef<HTMLInputElement>(null)
  const importVersion = useRef(0)

  async function openFile(selected: File) {
    const version = ++importVersion.current
    try {
      const source = await selected.text()
      const legacy = source.startsWith("GSP4")
        ? readGsp4(await selected.arrayBuffer())
        : /^\s*</.test(source)
          ? readJavaSketch(source)
          : undefined
      if (version !== importVersion.current) return
      if (!legacy) {
        replaceSketch(readSketch(source))
        return
      }
      replaceSketch({ ...newSketch(), pages: legacy.pages })
      if (legacy.skipped) {
        setNotice(
          messages.legacyObjectsSkipped.replace(
            "{count}",
            String(legacy.skipped)
          )
        )
      }
    } catch {
      if (version !== importVersion.current) return
      setNotice(
        /\.gsp$/i.test(selected.name)
          ? messages.legacyGsp
          : messages.invalidFile
      )
    }
  }

  async function exportDrawing(format: ImageFormat) {
    try {
      if (svg.current) await exportPage(svg.current, format)
    } catch {
      setNotice(messages.exportFailed)
    }
  }

  return (
    <>
      <DocumentBar
        {...viewControls}
        messages={messages}
        onNew={() => {
          importVersion.current++
          replaceSketch(newSketch())
        }}
        onOpen={() => file.current?.click()}
        onSave={() =>
          download(
            "geometry.json",
            new Blob([serializeSketch(project)], { type: "application/json" })
          )
        }
        onExport={exportDrawing}
      />
      <input
        hidden
        ref={file}
        type="file"
        accept=".json,.html,.htm,.gsp,application/json,text/html"
        onChange={(event) => {
          const selected = event.currentTarget.files?.[0]
          event.currentTarget.value = ""
          if (selected) void openFile(selected)
        }}
      />
    </>
  )
}
