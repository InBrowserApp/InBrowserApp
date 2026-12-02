import { Button } from "@workspace/ui/components/ui/button"
import { Eye } from "@workspace/ui/icons"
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
  language: string
  hiddenAvailable: boolean
  showHidden: boolean
  onToggleHidden: () => void
  svg: RefObject<SVGSVGElement | null>
  replaceSketch: (project: Sketch) => void
  setNotice: (notice: string) => void
  summary: string
  setSummary: (summary: string) => void
}

export function SketchFileControls({
  project,
  language,
  messages,
  svg,
  replaceSketch,
  setNotice,
  summary,
  setSummary,
  hiddenAvailable,
  showHidden,
  onToggleHidden,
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
        const document = readSketch(source)
        setSummary("")
        replaceSketch(document)
        return
      }
      const active = legacy.pages.findIndex((page) =>
        page.shapes.some((shape) => !shape.hidden)
      )
      replaceSketch({
        ...newSketch(),
        pages: legacy.pages,
        active: Math.max(0, active),
      })
      const imported = legacy.pages.reduce(
        (count, page) => count + page.shapes.length,
        0
      )
      const numbers = new Intl.NumberFormat(language)
      const dependent =
        "dependent" in legacy && typeof legacy.dependent === "number"
          ? legacy.dependent
          : undefined
      const report =
        dependent !== undefined
          ? messages.legacyImportSummary
              .replace("{imported}", numbers.format(imported))
              .replace("{total}", numbers.format(imported + legacy.skipped)) +
            (dependent > 0
              ? " " +
                messages.legacyMissingDependencies.replace(
                  "{dependent}",
                  numbers.format(dependent)
                )
              : "")
          : messages.legacyObjectsSkipped.replace(
              "{count}",
              numbers.format(legacy.skipped)
            )
      setSummary(`${selected.name} · ${report}`)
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
      if (svg.current) await exportPage(svg.current, format, language)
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
          setSummary("")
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
      {(summary || hiddenAvailable) && (
        <div className="flex flex-wrap items-center justify-between gap-1 border-t px-3 py-1">
          <p
            aria-live="polite"
            className="min-w-0 text-sm wrap-anywhere text-muted-foreground"
          >
            {summary}
          </p>
          {hiddenAvailable && (
            <Button
              size="sm"
              variant="ghost"
              aria-pressed={showHidden}
              onClick={onToggleHidden}
            >
              <Eye />
              {messages.showHidden}
            </Button>
          )}
        </div>
      )}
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
