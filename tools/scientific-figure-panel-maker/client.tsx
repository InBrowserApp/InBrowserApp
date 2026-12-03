import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, TriangleAlert } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { FigureControls, panelName } from "./controls"
import { examplePanels } from "./example"
import { figurePng, figureSvg, readPanel } from "./files"
import { arrangeFigure, emptyCalibration, reorderPanels } from "./figure"
import { FigurePreview } from "./preview"
import type { Messages } from "./controls"
import type { Calibration, Panel } from "./figure"

export default function ScientificFigurePanelMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [panels, setPanels] = useState<Panel[]>([])
  const [activeId, setActiveId] = useState<number | null>(null)
  const [columns, setColumns] = useState(2)
  const [gap, setGap] = useState(20)
  const [pending, setPending] = useState(0)
  const [readErrors, setReadErrors] = useState<string[]>([])
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)
  const nextId = useRef(1)
  const queue = useRef(Promise.resolve())
  const svg = useRef<SVGSVGElement>(null)
  const picker = useRef<HTMLDivElement>(null)

  const active = panels.find(({ id }) => id === activeId) ?? panels[0]
  const figure = arrangeFigure(panels, columns, gap)
  const issues = figure.tiles.flatMap(({ letter, bar }) =>
    bar && "issue" in bar ? [{ letter, message: m[bar.issue] }] : []
  )
  const hasScaleErrors = issues.length > 0
  const canExport = !pending && !hasScaleErrors
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 13 })
    .format

  function append(files: File[]) {
    setPending((count) => count + 1)
    queue.current = queue.current.then(async () => {
      const results = await Promise.allSettled(
        files.map((file) => readPanel(file, nextId.current++))
      )
      const accepted: Panel[] = []
      const failed: string[] = []
      results.forEach((result, index) => {
        if (result.status === "fulfilled") accepted.push(result.value)
        else failed.push(files[index]!.name)
      })
      setPanels((current) => [...current, ...accepted])
      setReadErrors(failed)
      setPending((count) => count - 1)
    })
  }

  function loadExample() {
    const examples = examplePanels([m.sampleOne, m.sampleTwo, m.sampleThree])
    setPanels(examples)
    setActiveId(null)
    nextId.current = examples.length + 1
    setColumns(3)
    setReadErrors([])
  }

  function updateCalibration(id: number, patch: Partial<Calibration>) {
    setPanels((current) =>
      current.map((panel) =>
        panel.id === id
          ? {
              ...panel,
              calibration: {
                ...(panel.calibration ?? emptyCalibration),
                ...patch,
              },
            }
          : panel
      )
    )
  }

  async function download(kind: "png" | "svg") {
    if (!svg.current) return
    setExportError(false)
    const source = figureSvg(svg.current)
    if (kind === "svg") {
      downloadBlob(source, "scientific-figure.svg")
      return
    }
    setExporting(true)
    try {
      downloadBlob(
        await figurePng(source, figure.height),
        "scientific-figure.png"
      )
    } catch {
      setExportError(true)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="grid gap-4">
      <div ref={picker}>
        <FileDropPicker
          name={active?.name ?? ""}
          compactName
          accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
          formats={m.imageFormats}
          icon={ImageIcon}
          labels={{
            chooseFile: m.addImages,
            changeFile: m.addImages,
            dropHint: m.dropImages,
          }}
          onFiles={append}
          example={
            pending ? undefined : { label: m.example, onClick: loadExample }
          }
        />
      </div>
      {pending > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.loading}
        </p>
      )}
      {readErrors.length > 0 && (
        <div role="status" className="grid gap-1 text-sm text-destructive">
          {readErrors.map((name, index) => (
            <p className="wrap-anywhere" key={index}>
              {m.loadFailed.replace("{name}", () => name)}
            </p>
          ))}
        </div>
      )}
      {active && (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,19rem)] lg:items-start">
          <section className="min-w-0 overflow-hidden rounded-xl border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
              <h2 className="font-semibold">{m.preview}</h2>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  disabled={exporting || !canExport}
                  onClick={() => void download("png")}
                >
                  <Download aria-hidden="true" />
                  {m.downloadPng}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={!canExport}
                  onClick={() => void download("svg")}
                >
                  {m.downloadSvg}
                </Button>
              </div>
            </div>
            <div className="max-h-[55svh] overflow-y-auto lg:max-h-[36rem]">
              <FigurePreview
                figure={figure}
                svg={svg}
                active={active.id}
                select={setActiveId}
                format={format}
                title={m.preview}
              />
            </div>
            {(hasScaleErrors || exportError) && (
              <ul
                role="status"
                className="grid gap-1.5 border-t p-4 text-sm text-destructive"
              >
                {issues.map(({ letter, message }) => (
                  <li className="flex items-start gap-2" key={letter}>
                    <TriangleAlert
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {panelName(m, letter)} · {message}
                    </span>
                  </li>
                ))}
                {exportError && <li>{m.exportFailed}</li>}
              </ul>
            )}
          </section>
          <FigureControls
            messages={m}
            tiles={figure.tiles}
            selected={active}
            columns={figure.columns}
            gap={gap}
            onColumns={setColumns}
            onGap={setGap}
            onSelect={setActiveId}
            onMove={(direction) => {
              setActiveId(active.id)
              setPanels((current) =>
                reorderPanels(current, active.id, direction)
              )
            }}
            onRemove={() => {
              if (panels.length === 1)
                picker.current?.querySelector("button")?.focus()
              setPanels((current) =>
                current.filter((panel) => panel.id !== active.id)
              )
            }}
            onCalibration={(patch) => updateCalibration(active.id, patch)}
          />
        </div>
      )}
    </div>
  )
}
