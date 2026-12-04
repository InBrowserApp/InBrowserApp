import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { HeaderView } from "./header-view"
import { ImageView } from "./image-view"
import type { Frame, Messages, Reply, Request, Unit } from "./types"

export default function Viewer({
  file,
  lang,
  messages: m,
  loading,
  onReady,
}: {
  file: File
  lang: string
  messages: Messages
  loading: ReactNode
  onReady: (file: File | null) => void
}) {
  const worker = useRef<Worker | null>(null)
  const latest = useRef(0)
  const [units, setUnits] = useState<Unit[] | null>()
  const [index, setIndex] = useState(0)
  const [plane, setPlane] = useState(0)
  const [planeInput, setPlaneInput] = useState("1")
  const [view, setView] = useState("image")
  const [image, setImage] = useState<{
    index: number
    plane: number
    frame: Frame | null
  }>()

  useEffect(() => {
    let reader: Worker | undefined
    function fail() {
      reader?.terminate()
      worker.current = null
      setUnits(null)
      onReady(null)
    }
    try {
      reader = new Worker(new URL("./reader.worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = reader
      reader.onmessage = ({ data }: MessageEvent<Reply>) => {
        if (worker.current !== reader) return
        if (data.type === "opened") {
          const firstImage = data.units.findIndex((unit) => unit.previewable)
          setIndex(Math.max(0, firstImage))
          setView(firstImage < 0 ? "header" : "image")
          setUnits(data.units)
          onReady(file)
        } else if (data.type === "failed") {
          fail()
        } else if (data.id === latest.current) {
          setImage(data)
        }
      }
      reader.onerror = () => {
        if (worker.current === reader) fail()
      }
      reader.postMessage({ type: "open", file } satisfies Request)
    } catch {
      fail()
    }
    return () => {
      worker.current = null
      reader?.terminate()
    }
  }, [file, onReady])

  const unit = units?.[index]
  useEffect(() => {
    if (!unit?.previewable) return
    const id = ++latest.current
    worker.current?.postMessage({
      type: "image",
      id,
      index,
      plane,
    } satisfies Request)
  }, [unit, index, plane])

  if (units === undefined) return loading
  if (!units || !unit) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{m.invalid}</AlertDescription>
      </Alert>
    )
  }
  const count = unit.axes[2] ?? 1
  const frame =
    image?.index === index && image.plane === plane ? image.frame : undefined
  const number = new Intl.NumberFormat(lang)
  return (
    <Tabs
      value={view}
      onValueChange={setView}
      dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
      className="min-h-0 flex-1 gap-0"
    >
      <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b px-3 py-2">
        <label className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          {m.hdu}
          <select
            value={index}
            className="h-8 w-full max-w-56 rounded-md border bg-background px-2 text-sm text-foreground sm:w-auto"
            onChange={(event) => {
              const next = Number(event.target.value)
              latest.current++
              setIndex(next)
              setPlane(0)
              setPlaneInput("1")
              if (!units[next]!.previewable) setView("header")
            }}
          >
            {units.map(({ name, kind }, i) => (
              <option key={i} value={i}>
                {i} · {name || (i === 0 ? m.primary : kind)}
              </option>
            ))}
          </select>
        </label>
        <TabsList className="max-w-full flex-wrap justify-start group-data-[orientation=horizontal]/tabs:h-auto">
          <TabsTrigger value="image" className="h-auto min-h-7">
            {m.image}
          </TabsTrigger>
          <TabsTrigger value="header" className="h-auto min-h-7">
            {m.header}
          </TabsTrigger>
        </TabsList>
        {unit.previewable && (
          <bdi className="ms-auto text-sm text-muted-foreground">
            {unit.axes.map((size) => number.format(size)).join(" × ")}
          </bdi>
        )}
      </div>
      <TabsContent
        forceMount
        value="image"
        className="flex min-h-0 flex-1 flex-col overflow-auto overscroll-contain data-[state=inactive]:hidden"
      >
        {unit.previewable && count > 1 && (
          <label className="flex shrink-0 flex-wrap items-center gap-2 border-b px-3 py-2 text-sm">
            {m.plane}
            <input
              type="number"
              min={1}
              max={count}
              value={planeInput}
              dir="ltr"
              className="h-8 w-20 rounded-md border bg-background px-2 tabular-nums"
              onChange={(event) => {
                const value = event.target.value
                const next = Number(value)
                setPlaneInput(value)
                if (Number.isInteger(next) && next >= 1 && next <= count)
                  setPlane(next - 1)
              }}
              onBlur={() => setPlaneInput(String(plane + 1))}
            />
            <span className="text-muted-foreground">
              {m.planeCount.replace("{count}", number.format(count))}
            </span>
          </label>
        )}
        {!unit.previewable ? (
          <p className="p-4 text-sm text-muted-foreground">
            {m.imageUnavailable}
          </p>
        ) : frame === undefined ? (
          <p
            role="status"
            className="flex items-center justify-center gap-2 p-5"
          >
            <Spinner aria-hidden="true" />
            {m.loadingImage}
          </p>
        ) : frame === null ? (
          <Alert variant="destructive">
            <AlertDescription>{m.imageError}</AlertDescription>
          </Alert>
        ) : (
          <ImageView
            key={`${index}:${plane}`}
            frame={frame}
            axes={unit.axes}
            messages={m}
          />
        )}
      </TabsContent>
      <TabsContent
        forceMount
        value="header"
        className="flex min-h-0 flex-1 flex-col data-[state=inactive]:hidden"
      >
        <HeaderView cards={unit.cards} messages={m} />
      </TabsContent>
    </Tabs>
  )
}
