import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import {
  BookOpen,
  Download,
  FileImage,
  FilePenLine,
  Folder,
  Redo2,
  Scan,
  Undo2,
  Workflow,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readBpmnFile } from "./document"
import example from "@tool/bpmn-viewer/example?raw"
import { createModeler, exportXml, fitDiagram } from "./modeler"
import type { EditorEngine } from "./modeler"
import type Messages from "./messages/en.json"

type Labels = Omit<
  typeof Messages,
  | "aboutHeading"
  | "aboutBody"
  | "stepsHeading"
  | "step1"
  | "step2"
  | "step3"
  | "filesHeading"
  | "filesBody"
>
type ErrorLabel = "startError" | "openError" | "saveError"
const exampleName = "approval-process"

export default function Editor({ labels: m }: { labels: Labels }) {
  const host = useRef<HTMLDivElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const previous = useRef<{ xml: string; name: string }>(null)
  const busy = useRef(false)
  const [engine, setEngine] = useState<EditorEngine>()
  const [name, setName] = useState(exampleName)
  const [working, setWorking] = useState(false)
  const [history, setHistory] = useState({ undo: false, redo: false })
  const [error, setError] = useState<ErrorLabel>()

  function syncHistory({ stack }: EditorEngine) {
    setHistory({
      undo: stack.canUndo() || previous.current !== null,
      redo: stack.canRedo(),
    })
  }

  function fit({ canvas }: EditorEngine) {
    canvas.resized()
    const palette = host.current?.querySelector(".djs-palette")
    fitDiagram(
      canvas,
      palette ? palette.getBoundingClientRect().width + 18 : 70
    )
  }

  useEffect(() => {
    const target = host.current!
    let disposed = false
    let active: EditorEngine | undefined
    let observer: ResizeObserver | undefined
    async function initialize() {
      try {
        const created = await createModeler(target, m.palette)
        if (disposed) {
          created.modeler.destroy()
          return
        }
        active = created
        await created.modeler.importXML(example)
        if (disposed) return
        created.modeler.on("commandStack.changed", () => syncHistory(created))
        observer = new ResizeObserver(() => created.canvas.resized())
        observer.observe(target)
        fit(created)
        setEngine(created)
      } catch {
        if (!disposed) setError("startError")
      }
    }

    void initialize()
    return () => {
      disposed = true
      observer?.disconnect()
      active?.modeler.destroy()
    }
  }, [m.palette])

  async function perform(
    action: (active: EditorEngine) => Promise<void>,
    errorLabel: ErrorLabel
  ) {
    if (!engine || busy.current) return
    busy.current = true
    setWorking(true)
    setError(undefined)
    try {
      await action(engine)
    } catch {
      setError(errorLabel)
    } finally {
      busy.current = false
      setWorking(false)
    }
  }

  function replace(
    nextName: string,
    read?: () => Promise<string>,
    restore = false
  ) {
    void perform(async (active) => {
      const { modeler } = active
      const xml = await read?.()
      const backup = { xml: await exportXml(modeler), name }
      const before = modeler.getDefinitions()
      try {
        if (xml !== undefined) await modeler.importXML(xml)
        else await modeler.createDiagram()
      } catch (error) {
        if (modeler.getDefinitions() !== before) {
          await modeler.importXML(backup.xml)
          syncHistory(active)
          fit(active)
        }
        throw error
      }
      previous.current = restore ? null : backup
      setName(nextName)
      syncHistory(active)
      fit(active)
    }, "openError")
  }

  function undo() {
    if (engine?.stack.canUndo()) engine.stack.undo()
    else if (previous.current) {
      const project = previous.current
      replace(project.name, async () => project.xml, true)
    }
  }

  function save(format: "bpmn" | "svg") {
    void perform(async ({ modeler }) => {
      const contents =
        format === "bpmn"
          ? await exportXml(modeler)
          : (await modeler.saveSVG()).svg
      downloadBlob(
        new Blob([contents], {
          type: format === "bpmn" ? "application/xml" : "image/svg+xml",
        }),
        `${name}.${format}`
      )
    }, "saveError")
  }

  function zoom(factor: number) {
    if (!engine) return
    const { canvas } = engine
    canvas.zoom(Math.max(0.1, Math.min(4, canvas.zoom() * factor)), "auto")
  }

  const disabled = !engine || working
  return (
    <section
      aria-label={m.diagram}
      className="min-w-0 overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={disabled}
            onClick={() => replace("process")}
          >
            <FilePenLine aria-hidden="true" />
            {m.newDiagram}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={disabled}
            onClick={() => fileInput.current?.click()}
          >
            <Folder aria-hidden="true" />
            {m.open}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={disabled}
            onClick={() => replace(exampleName, async () => example)}
          >
            <BookOpen aria-hidden="true" />
            {m.example}
          </Button>
          <input
            type="file"
            ref={fileInput}
            hidden
            accept=".bpmn,.xml,application/xml,text/xml"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file)
                replace(
                  file.name.replace(/\.(?:bpmn|xml)$/i, "") || "process",
                  () => readBpmnFile(file)
                )
            }}
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            disabled={disabled}
            onClick={() => save("bpmn")}
          >
            <Download aria-hidden="true" />
            {m.save}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={disabled}
            onClick={() => save("svg")}
          >
            <FileImage aria-hidden="true" />
            {m.exportSvg}
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b px-3 py-1.5">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Workflow
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          {m.diagram}
        </h2>
        <div className="flex items-center gap-1">
          {(
            [
              [m.undo, Undo2, undo, !history.undo],
              [m.redo, Redo2, () => engine?.stack.redo(), !history.redo],
              [m.zoomOut, ZoomOut, () => zoom(0.8), false],
              [m.zoomIn, ZoomIn, () => zoom(1.25), false],
              [
                m.fit,
                Scan,
                () => {
                  if (engine) fit(engine)
                },
                false,
              ],
            ] as const
          ).map(([label, Icon, onClick, unavailable]) => (
            <DocumentIconButton
              key={label}
              label={label}
              disabled={disabled || unavailable}
              onClick={onClick}
            >
              <Icon />
            </DocumentIconButton>
          ))}
        </div>
      </div>
      {error && (
        <p role="alert" className="border-b px-4 py-2 text-sm text-destructive">
          {m[error]}
        </p>
      )}
      <div className="relative">
        <div
          ref={host}
          dir="ltr"
          className="bpmn-editor-canvas h-[480px] sm:h-[540px]"
          aria-busy={working || (!engine && !error)}
          inert={working}
        />
        {!engine && !error && (
          <p
            className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-muted-foreground"
            role="status"
          >
            {m.loading}
          </p>
        )}
      </div>
      <p className="border-t px-4 py-3 text-sm text-muted-foreground">
        {m.toolHelp}
      </p>
    </section>
  )
}
