import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { useCallback, useEffect, useRef, useState } from "react"
import { Lock } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { CalibrationPanel } from "./components/calibration-panel"
import { GraphView, type GraphImage } from "./components/graph-view"
import { PointsPanel } from "./components/points-panel"
import { ImagePicker } from "./components/image-picker"
import {
  calibrate,
  ticks,
  type Anchors,
  type Point,
  type Scales,
  type Tick,
} from "./core/digitizer"
import example from "./example.png?url"
import type Messages from "./messages/en.json"

const emptyAnchors: Anchors = {
  X1: { pixel: null, value: "" },
  X2: { pixel: null, value: "" },
  Y1: { pixel: null, value: "" },
  Y2: { pixel: null, value: "" },
}

const initialScales: Scales = { x: "linear", y: "linear" }

// The 2× PNG has X=5 and X=25 on the baseline, and Y=20 and Y=80 on the left axis.
const exampleAnchors: Anchors = {
  X1: { pixel: { x: 362.667, y: 730 }, value: "5" },
  X2: { pixel: { x: 1157.333, y: 730 }, value: "25" },
  Y1: { pixel: { x: 164, y: 612 }, value: "20" },
  Y2: { pixel: { x: 164, y: 258 }, value: "80" },
}

export default function PlotDigitizer({
  messages: m,
  language,
}: {
  messages: typeof Messages
  language: string
}) {
  const fileInput = useRef<HTMLInputElement>(null)
  const graphTop = useRef<HTMLDivElement>(null)
  const load = useRef({ id: 0 })
  const [image, setImage] = useState<GraphImage | null>(null)
  const [imageError, setImageError] = useState(false)
  const [draggingOver, setDraggingOver] = useState(false)
  const [anchors, setAnchors] = useState(emptyAnchors)
  const [scales, setScales] = useState(initialScales)
  const [activeTick, setActiveTick] = useState<Tick | null>("X1")
  const [picking, setPicking] = useState(false)
  const [points, setPoints] = useState<readonly Point[]>([])
  const [highlighted, setHighlighted] = useState<number | null>(null)
  const [badPoint, setBadPoint] = useState(false)
  const calibration = calibrate(anchors, scales, language)
  const coordinates =
    calibration.status === "ready" ? points.map(calibration.project) : []

  const startImage = useCallback((nextImage: GraphImage, isExample = false) => {
    setImage(nextImage)
    setAnchors(isExample ? exampleAnchors : emptyAnchors)
    setScales(initialScales)
    setActiveTick(isExample ? null : "X1")
    setPicking(isExample)
    setPoints([])
    setHighlighted(null)
    setBadPoint(false)
    setImageError(false)
  }, [])

  const loadImage = useCallback(
    async (file: File) => {
      const id = ++load.current.id
      setImageError(false)
      const src = URL.createObjectURL(file)
      const next = new Image()
      next.src = src
      try {
        await next.decode()
        if (id === load.current.id && next.naturalWidth && next.naturalHeight) {
          startImage({
            src,
            name: file.name,
            width: next.naturalWidth,
            height: next.naturalHeight,
          })
          return
        }
        if (id === load.current.id) setImageError(true)
      } catch {
        if (id === load.current.id) setImageError(true)
      }
      URL.revokeObjectURL(src)
    },
    [startImage]
  )

  useEffect(() => {
    function paste(event: ClipboardEvent) {
      const file = [...(event.clipboardData?.files ?? [])].find((item) =>
        item.type.startsWith("image/")
      )
      if (!file) return
      event.preventDefault()
      void loadImage(file)
    }
    const pending = load.current
    window.addEventListener("paste", paste)
    return () => {
      ++pending.id
      window.removeEventListener("paste", paste)
    }
  }, [loadImage])

  useEffect(
    () => () => {
      if (image?.src.startsWith("blob:")) URL.revokeObjectURL(image.src)
    },
    [image]
  )

  function openExample() {
    ++load.current.id
    startImage(
      { src: example, name: m.exampleName, width: 1440, height: 880 },
      true
    )
  }

  function mark(point: Point) {
    if (picking && calibration.status === "ready") {
      const projected = calibration.project(point)
      setBadPoint(!projected)
      if (projected) setPoints((previous) => [...previous, point])
    } else if (activeTick) {
      setAnchors({
        ...anchors,
        [activeTick]: { ...anchors[activeTick], pixel: point },
      })
      setActiveTick(
        ticks.find((tick) => tick !== activeTick && !anchors[tick].pixel) ??
          null
      )
    }
  }

  const chooseFile = () => fileInput.current?.click()
  const instruction = picking
    ? m.pickData
    : activeTick
      ? m.pickTick.replace("{point}", activeTick)
      : calibration.status === "ready"
        ? m.startPicking
        : m.finishCalibration

  return (
    <ExpandableWorkspace
      label={m.graphWorkspace}
      messages={m}
      active={Boolean(image)}
    >
      <div
        className="min-w-0 space-y-3"
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return
          event.preventDefault()
          setDraggingOver(true)
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setDraggingOver(false)
        }}
        onDrop={(event) => {
          const file = event.dataTransfer.files[0]
          if (!file) return
          event.preventDefault()
          setDraggingOver(false)
          void loadImage(file)
        }}
      >
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ""
            if (file) void loadImage(file)
          }}
        />
        {imageError && (
          <p
            role="alert"
            className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {m.imageError}
          </p>
        )}
        {image ? (
          <div
            className={cn(
              "grid items-start gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.48fr)]",
              draggingOver && "rounded-xl ring-2 ring-ring"
            )}
          >
            <div ref={graphTop} className="min-w-0 scroll-mt-20">
              <GraphView
                key={image.src}
                image={image}
                anchors={anchors}
                activeTick={activeTick}
                points={points}
                instruction={instruction}
                canMark={picking || activeTick !== null}
                messages={m}
                onMark={mark}
                onChangeImage={chooseFile}
                highlighted={highlighted}
                onHighlight={setHighlighted}
              />
            </div>
            {picking ? (
              <PointsPanel
                points={coordinates}
                messages={m}
                error={
                  badPoint || coordinates.some((point) => point === null)
                    ? m.invalidPoint
                    : ""
                }
                highlighted={highlighted}
                onHighlight={setHighlighted}
                onRemove={(index) => {
                  setPoints((previous) =>
                    previous.filter((_, current) => current !== index)
                  )
                  setHighlighted(null)
                }}
                onEditCalibration={() => {
                  setBadPoint(false)
                  setPicking(false)
                }}
              />
            ) : (
              <CalibrationPanel
                anchors={anchors}
                scales={scales}
                activeTick={activeTick}
                ready={calibration.status === "ready"}
                error={
                  calibration.status === "ready" ||
                  calibration.status === "incomplete"
                    ? undefined
                    : m[calibration.status]
                }
                messages={m}
                onSelectTick={(tick) => {
                  setActiveTick(tick)
                  graphTop.current?.scrollIntoView({ block: "nearest" })
                }}
                onValue={(tick, value) =>
                  setAnchors({
                    ...anchors,
                    [tick]: { ...anchors[tick], value },
                  })
                }
                onScale={(axis, scale) =>
                  setScales({ ...scales, [axis]: scale })
                }
                onApply={() => {
                  setActiveTick(null)
                  setPicking(true)
                  graphTop.current?.scrollIntoView({ block: "nearest" })
                }}
              />
            )}
          </div>
        ) : (
          <ImagePicker
            messages={m}
            example={example}
            draggingOver={draggingOver}
            onChoose={chooseFile}
            onExample={openExample}
          />
        )}
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock aria-hidden="true" className="size-3.5 shrink-0" />
          {m.localProcessing}
        </p>
      </div>
    </ExpandableWorkspace>
  )
}
