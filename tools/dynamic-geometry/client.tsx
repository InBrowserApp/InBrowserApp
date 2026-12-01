import { useMemo, useRef, useState } from "react"
import { Triangle } from "@workspace/ui/icons"
import { Button } from "@workspace/ui/components/ui/button"
import { AdvancedBar, CustomToolsBar, GraphEditor } from "./advanced-controls"
import { GeometryCanvas } from "./canvas"
import { defaultColor } from "./drawing"
import { removeShape, resolve } from "./core/model"
import { example } from "./document"
import { PagesBar } from "./pages-bar"
import { SketchFileControls } from "./sketch-file-controls"
import { pathDomain } from "./sampled-paths"
import { EditBar, ToolPicker, type Messages } from "./toolbar"
import { useAnimation } from "./use-animation"
import { useFullscreen } from "./use-fullscreen"
import { useInteraction } from "./use-interaction"
import { useSketch } from "./use-sketch"
import { useTools } from "./use-tools"
import { useViewport } from "./use-viewport"
import { initialView, viewBounds } from "./viewport"

export type { Messages } from "./toolbar"

export default function GeometryClient({
  messages,
  language,
}: {
  messages: Messages
  language: string
}) {
  const sketch = useSketch()
  const { project, shapes, commitProject } = sketch
  const [grid, setGrid] = useState(true)
  const [showHidden, setShowHidden] = useState(false)
  const [view, setView] = useState(initialView)
  const [notice, setNotice] = useState("")
  const [importSummary, setImportSummary] = useState("")
  const [speed, setSpeed] = useState(1)
  const svg = useRef<SVGSVGElement>(null)
  const fullscreen = useFullscreen()
  const viewport = useViewport(svg, fullscreen.active)
  const animation = useAnimation()
  const base = useMemo(() => resolve(shapes), [shapes])
  const tools = useTools(sketch, messages, base, setNotice)
  const animatedId = animation.motion?.id
  const parameter = animation.parameter
  const frame = useMemo(() => {
    if (animatedId === undefined) return shapes
    return shapes.map((shape) =>
      shape.id === animatedId ? { ...shape, parameter } : shape
    )
  }, [shapes, animatedId, parameter])
  const geometry = useMemo(
    () => (frame === shapes ? base : resolve(frame)),
    [base, frame, shapes]
  )

  function resetEditor(resetView = false) {
    animation.stop()
    tools.selectTool("move")
    if (resetView) setView(initialView)
  }

  function remove() {
    if (!tools.selectedShape) return
    sketch.commit(removeShape(shapes, tools.selectedShape.id))
    resetEditor()
  }

  function history(action: "undo" | "redo") {
    sketch[action]()
    setImportSummary("")
    resetEditor()
  }

  const interaction = useInteraction({
    moving: tools.moving,
    box: viewport.box,
    view,
    setView,
    shapes,
    setShapes: sketch.setShapes,
    recordShapes: sketch.recordShapes,
    geometry: base,
    activate(position, id) {
      animation.stop()
      tools.activate(position, id)
    },
    undo: () => history("undo"),
    redo: () => history("redo"),
    escape: () => resetEditor(),
    remove,
  })

  function animate() {
    if (animation.motion) {
      animation.stop()
      setNotice("")
      return
    }
    const point = tools.selectedShape
    const path =
      point?.kind === "onCurve" ? base.get(point.refs[0]!) : undefined
    const domain = pathDomain(path, viewBounds(view, viewport.box))
    if (!point || !domain || domain[0] >= domain[1]) {
      setNotice(messages.animationUnavailable)
      return
    }
    setNotice("")
    animation.start({
      id: point.id,
      domain,
      start: point.parameter ?? 0,
      loop: path?.type === "circle",
      speed,
    })
  }

  function addPage(duplicate: boolean) {
    commitProject({
      ...project,
      active: project.pages.length,
      pages: [...project.pages, { name: "", shapes: duplicate ? shapes : [] }],
    })
    resetEditor(true)
  }

  function deletePage() {
    const pages = project.pages.filter((_, index) => index !== project.active)
    commitProject({
      ...project,
      pages,
      active: Math.min(project.active, pages.length - 1),
    })
    resetEditor(true)
  }

  return (
    <div className="grid gap-7">
      <div
        ref={fullscreen.ref}
        className={`border bg-card shadow-sm ${
          fullscreen.active
            ? "flex h-dvh w-full flex-col overflow-auto"
            : "overflow-hidden rounded-xl"
        } ${fullscreen.fallback ? "fixed inset-0 z-50" : ""}`}
      >
        <PagesBar
          messages={messages}
          pages={project.pages}
          active={project.active}
          go={(index) => {
            sketch.goToPage(index)
            resetEditor(true)
          }}
          add={() => addPage(false)}
          duplicate={() => addPage(true)}
          remove={deletePage}
          rename={sketch.rename}
        />
        <ToolPicker
          messages={messages}
          tool={tools.tool}
          onSelect={(tool) => {
            animation.stop()
            tools.selectTool(tool)
          }}
        />
        <AdvancedBar
          messages={messages}
          graphOpen={tools.graphOpen}
          editGraph={!!tools.selectedGraph}
          customOpen={tools.customOpen}
          playing={!!animation.motion}
          fullscreen={fullscreen.active}
          speed={speed}
          color={
            tools.selectedShape
              ? (tools.selectedShape.color ?? defaultColor)
              : undefined
          }
          graph={() => {
            animation.stop()
            tools.toggleGraph()
          }}
          custom={() => {
            animation.stop()
            tools.toggleCustom()
          }}
          animate={animate}
          expand={fullscreen.toggle}
          setSpeed={setSpeed}
          changeColor={(color) => {
            const shape = tools.selectedShape
            if (shape && color !== (shape.color ?? defaultColor)) {
              sketch.commit(
                shapes.map((item) =>
                  item.id === shape.id ? { ...item, color } : item
                )
              )
            }
          }}
        />
        {tools.graphOpen && (
          <GraphEditor
            messages={messages}
            graphs={shapes.filter((shape) => shape.kind === "graph")}
            selected={tools.selectedGraph?.id}
            onChoose={tools.chooseGraph}
            onSubmit={tools.plot}
            onClose={tools.toggleGraph}
          />
        )}
        {tools.customOpen && (
          <CustomToolsBar
            messages={messages}
            tools={project.tools}
            active={tools.customIndex}
            outputCount={tools.outputCount}
            capture={tools.capture}
            pick={tools.chooseCustom}
            save={tools.saveCustom}
            cancel={tools.toggleCustom}
            remove={tools.deleteCustom}
          />
        )}
        <EditBar
          messages={messages}
          tool={tools.tool}
          inputCount={tools.inputCount}
          notice={notice || tools.instruction}
          canUndo={sketch.canUndo}
          canRedo={sketch.canRedo}
          canRemove={!!tools.selectedShape}
          onUndo={() => history("undo")}
          onRedo={() => history("redo")}
          onRemove={remove}
        />
        <GeometryCanvas
          {...interaction}
          {...viewport}
          svgRef={svg}
          label={messages.canvas}
          language={language}
          view={view}
          geometry={geometry}
          shapes={frame}
          selection={tools.selection}
          showHidden={showHidden}
          grid={grid}
          moving={tools.moving}
          fullscreen={fullscreen.active}
        />
        <SketchFileControls
          language={language}
          messages={messages}
          grid={grid}
          project={project}
          svg={svg}
          replaceSketch={(next) => {
            commitProject(next)
            setShowHidden(false)
            resetEditor(true)
          }}
          setNotice={setNotice}
          summary={importSummary}
          setSummary={setImportSummary}
          hiddenAvailable={shapes.some((shape) => shape.hidden)}
          showHidden={showHidden}
          onToggleHidden={() => {
            setShowHidden(!showHidden)
            if (showHidden && tools.selectedShape?.hidden)
              tools.selectTool("move")
          }}
          onToggleGrid={() => setGrid(!grid)}
          onZoom={(factor) =>
            setView((previous) => ({
              ...previous,
              scale: Math.max(5, Math.min(300, previous.scale * factor)),
            }))
          }
          onResetView={() => setView(initialView)}
        />
      </div>
      <Button
        variant="outline"
        size="sm"
        className="justify-self-start"
        onClick={() => {
          sketch.commit(example)
          resetEditor(true)
        }}
      >
        <Triangle />
        {messages.example}
      </Button>
    </div>
  )
}
