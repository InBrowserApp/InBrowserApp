import { lazy, Suspense, useEffect, useId, useState } from "react"
import { parseNumber } from "@workspace/localized-number"
import { Download, Maximize2, Scissors } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { axisIndexes, midpoint } from "./geometry"
import { createWorker, example } from "./worker"
import { CutSettings } from "./cut-settings"
import { Dimensions } from "./dimensions"
import type { Axis, Operation, Options, Source } from "./geometry"
import type Messages from "./messages/en.json"

const Preview = lazy(() => import("./preview"))

export default function Editor({
  file,
  source,
  messages: m,
  lang,
}: {
  file: File
  source: Source
  messages: typeof Messages
  lang: string
}) {
  const id = useId()
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 12,
    useGrouping: false,
  })
  const [mode, setMode] = useState<"cut" | "scale">("cut")
  const [axis, setAxis] = useState<Axis>(2)
  const [position, setPosition] = useState(() =>
    format.format(midpoint(source.min[2], source.max[2]))
  )
  const [percent, setPercent] = useState(() => format.format(100))
  const [showResult, setShowResult] = useState(false)
  const { result, run, status } = useMeshWorker<Operation, Options>(
    example,
    createWorker,
    (file, settings) => ({ file, settings })
  )
  const output = showResult && !status ? result?.data : undefined
  const cut = output?.kind === "cut" ? output : undefined
  const working = status === "working"
  const min = source.min[axis]
  const max = source.max[axis]
  const parsedPlane = parseNumber(position, lang)
  const plane = parsedPlane.kind === "valid" ? parsedPlane.value : undefined
  const validPlane =
    plane !== undefined && max > min && plane >= min && plane <= max
  const parsedPercent = parseNumber(percent, lang)
  const factor = parsedPercent.kind === "valid" ? parsedPercent.value / 100 : 0
  const validScale =
    factor > 0 &&
    axisIndexes.every((index) =>
      Number.isFinite((source.max[index] - source.min[index]) * factor)
    )
  const stem = file.name.replace(/\.stl$/i, "") || "model"
  const repairHref = `${lang === "en" ? "" : `/${lang}`}/tools/stl-mesh-repair/`

  useEffect(() => {
    if (result?.data.kind === "scale")
      downloadBlob(result.data.blob, `${stem}-scaled.stl`)
  }, [result, stem])

  function updatePosition(value: string) {
    setShowResult(false)
    setPosition(value)
  }

  function handleApply() {
    if (working) return
    if (mode === "cut" && validPlane) {
      setShowResult(true)
      void run(file, { action: "cut", axis, position: plane })
    } else if (mode === "scale" && validScale) {
      setShowResult(true)
      void run(file, { action: "scale", factor })
    }
  }

  return (
    <div className="grid min-w-0 gap-3">
      <p className="truncate text-sm font-medium" dir="auto" title={file.name}>
        {file.name}
      </p>
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(18rem,31%)]">
        <Suspense
          fallback={
            <div
              className="h-64 rounded-lg border bg-muted md:h-96"
              aria-hidden="true"
            />
          }
        >
          <Preview
            source={source}
            cut={cut}
            axis={axis}
            position={mode === "cut" && validPlane ? plane : undefined}
            messages={m}
          />
        </Suspense>
        <div
          className="grid gap-4 rounded-lg border p-3 sm:p-4"
          aria-busy={working}
        >
          <Tabs
            dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
            value={mode}
            onValueChange={(value) => {
              if (working) return
              setMode(value === "scale" ? "scale" : "cut")
              setShowResult(false)
            }}
          >
            <TabsList className="w-full">
              <TabsTrigger value="cut">
                <Scissors aria-hidden="true" />
                {m.cut}
              </TabsTrigger>
              <TabsTrigger value="scale">
                <Maximize2 aria-hidden="true" />
                {m.scale}
              </TabsTrigger>
            </TabsList>
            <form
              className="grid gap-3"
              onSubmit={(event) => {
                event.preventDefault()
                handleApply()
              }}
            >
              <TabsContent value="cut" className="grid gap-3">
                <CutSettings
                  axis={axis}
                  position={position}
                  plane={plane}
                  min={min}
                  max={max}
                  valid={validPlane}
                  working={working}
                  format={format}
                  messages={m}
                  onAxis={(index) => {
                    setAxis(index)
                    updatePosition(
                      format.format(
                        midpoint(source.min[index], source.max[index])
                      )
                    )
                  }}
                  onPosition={updatePosition}
                />
              </TabsContent>
              <TabsContent value="scale" className="grid gap-1.5">
                <Label htmlFor={`${id}-scale`}>{m.scalePercent}</Label>
                <Input
                  id={`${id}-scale`}
                  type="text"
                  inputMode="decimal"
                  value={percent}
                  onChange={(event) => {
                    setShowResult(false)
                    setPercent(event.currentTarget.value)
                  }}
                  aria-invalid={!validScale}
                  aria-describedby={
                    validScale ? undefined : `${id}-scale-error`
                  }
                  disabled={working}
                />
                {!validScale && (
                  <p
                    id={`${id}-scale-error`}
                    className="text-xs text-destructive"
                  >
                    {m.invalidScale}
                  </p>
                )}
              </TabsContent>
              <Dimensions
                source={source}
                factor={mode === "scale" && validScale ? factor : undefined}
                format={format}
                messages={m}
              />
              <Button
                type="submit"
                disabled={
                  working || !(mode === "cut" ? validPlane : validScale)
                }
              >
                {working ? (
                  <Spinner data-icon="inline-start" aria-hidden="true" />
                ) : mode === "cut" ? (
                  <Scissors data-icon="inline-start" aria-hidden="true" />
                ) : (
                  <Download data-icon="inline-start" aria-hidden="true" />
                )}
                {working
                  ? m.working
                  : mode === "cut"
                    ? m.cutModel
                    : m.downloadScaled}
              </Button>
            </form>
          </Tabs>
          <p className="sr-only" role="status">
            {working ? m.working : cut ? m.cutReady : ""}
          </p>
          {cut && (
            <div className="grid min-w-0 gap-2 border-t pt-3">
              {(["positive", "negative"] as const).map((side) => (
                <Button
                  key={side}
                  type="button"
                  variant="outline"
                  onClick={() =>
                    downloadBlob(cut[side].blob, `${stem}-${side}.stl`)
                  }
                  className="h-auto min-h-9 justify-start text-start whitespace-normal"
                >
                  <span
                    className={`size-2 shrink-0 rounded-full ${side === "positive" ? "bg-[#659ce8]" : "bg-[#e6a655]"}`}
                    aria-hidden="true"
                  />
                  {side === "positive"
                    ? m.downloadPositive
                    : m.downloadNegative}
                  <Download
                    data-icon="inline-end"
                    className="ms-auto shrink-0"
                    aria-hidden="true"
                  />
                </Button>
              ))}
            </div>
          )}
          {showResult &&
            (status === "failed" ||
              output?.kind === "notSolid" ||
              output?.kind === "noSplit") && (
              <Alert variant="destructive" role="alert">
                <AlertDescription>
                  {output?.kind === "notSolid"
                    ? m.notSolid
                    : output?.kind === "noSplit"
                      ? m.noSplit
                      : m.failed}
                  {output?.kind === "notSolid" && (
                    <a
                      href={repairHref}
                      className="underline underline-offset-4"
                    >
                      {m.repair}
                    </a>
                  )}
                </AlertDescription>
              </Alert>
            )}
        </div>
      </div>
    </div>
  )
}
