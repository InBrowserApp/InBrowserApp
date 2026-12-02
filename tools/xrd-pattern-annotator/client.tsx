import { useId, useRef, useState } from "react"

import { parseNumber } from "@workspace/localized-number"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, Trash2 } from "@workspace/ui/icons"

import { Chart, downloadChart } from "./chart"
import {
  maxBytes,
  maxLabelLength,
  nearestIndex,
  parsePattern,
} from "./core/pattern"
import { exampleLabels, examplePoints } from "./example"
import { ImportControls } from "./import-controls"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "article">

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [source, setSource] = useState({
    name: m.exampleName,
    points: examplePoints,
  })
  const [annotations, setAnnotations] = useState(exampleLabels)
  const [error, setError] = useState<string | null>(null)
  const number = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 17,
    useGrouping: false,
  })
  const display = new Intl.NumberFormat(lang, { maximumSignificantDigits: 7 })
  const [angleInput, setAngle] = useState<number | string>(() =>
    nearestIndex(examplePoints, 38.2)
  )
  const upload = useRef(0)
  const svgRef = useRef<SVGSVGElement>(null)
  const angleId = useId()
  const hintId = useId()
  const { points } = source
  const low = points[0]!.angle
  const high = points.at(-1)!.angle
  const angle =
    typeof angleInput === "number"
      ? number.format(points[angleInput]!.angle)
      : angleInput
  const parsed = parseNumber(angle, lang)
  const selected =
    typeof angleInput === "number"
      ? angleInput
      : parsed.kind === "valid" && parsed.value >= low && parsed.value <= high
        ? nearestIndex(points, parsed.value)
        : null
  const current = selected === null ? null : points[selected]!
  const alreadyLabeled = annotations.some(({ index }) => index === selected)
  const angleLabel = (index: number) =>
    `${number.format(points[index]!.angle)}°`
  const chartLabels = annotations.map(({ index, text }) => ({
    index,
    text: text.trim() || angleLabel(index),
  }))

  function plotText(text: string, name: string) {
    const result = parsePattern(text)
    if (result.kind === "invalidRow")
      return m.invalidRow.replace("{line}", display.format(result.line))
    if (result.kind !== "ok") return m[result.kind]
    setSource({ name, points: result.points })
    setAnnotations([])
    setAngle(0)
    return null
  }

  async function openFile(file: File) {
    const request = ++upload.current
    setError(null)
    if (file.size >= maxBytes) {
      setError(m.tooLarge)
      return
    }
    try {
      const text = await file.text()
      if (request === upload.current) setError(plotText(text, file.name))
    } catch {
      if (request === upload.current) setError(m.readFailed)
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="grid gap-2 border-b p-3 sm:px-5">
        <ImportControls
          messages={m}
          onOpen={(file) => void openFile(file)}
          onPaste={(text) => {
            upload.current++
            setError(null)
            return plotText(text, m.pastedName)
          }}
          onExample={() => {
            upload.current++
            setError(null)
            setSource({ name: m.exampleName, points: examplePoints })
            setAnnotations(exampleLabels)
            setAngle(nearestIndex(examplePoints, 38.2))
          }}
          onDownload={() => downloadChart(svgRef.current!)}
        />
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>

      <div className="grid min-w-0 items-start gap-3 p-3 sm:gap-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0 overflow-hidden rounded-lg border">
          <p
            className="truncate border-b bg-muted/25 px-3 py-2 text-sm font-medium"
            dir="auto"
            title={source.name}
          >
            {source.name}
          </p>
          <Chart
            svgRef={svgRef}
            points={points}
            annotations={chartLabels}
            selected={selected}
            lang={lang}
            label={m.chart}
            intensity={m.intensity}
            onSelect={setAngle}
          />
        </div>

        <div className="grid min-w-0 gap-3">
          <form
            className="grid gap-2 rounded-lg border bg-muted/20 p-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (selected === null || alreadyLabeled) return
              setAnnotations((previous) =>
                [
                  ...previous,
                  { index: selected, text: angleLabel(selected) },
                ].sort((a, b) => a.index - b.index)
              )
            }}
          >
            <label
              htmlFor={angleId}
              className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm font-medium"
            >
              <span>
                {m.angle}{" "}
                <bdi dir="ltr" className="font-normal text-muted-foreground">
                  (2θ, °)
                </bdi>
              </span>
              <bdi
                dir="ltr"
                className="text-xs font-normal text-muted-foreground"
              >
                {display.format(low)}°–{display.format(high)}°
              </bdi>
            </label>
            <Input
              id={angleId}
              value={angle}
              inputMode="decimal"
              dir="ltr"
              aria-describedby={hintId}
              aria-invalid={
                (angle.trim() !== "" && selected === null) || undefined
              }
              onChange={(event) => setAngle(event.target.value)}
            />
            <p id={hintId} className="text-xs text-muted-foreground">
              {m.angleHint}
            </p>
            {current && (
              <dl className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">{m.angle}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi>{number.format(current.angle)}°</bdi>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {m.intensity}
                  </dt>
                  <dd className="font-medium tabular-nums">
                    <bdi>{display.format(current.intensity)}</bdi>
                  </dd>
                </div>
              </dl>
            )}
            <Button
              type="submit"
              disabled={selected === null || alreadyLabeled}
            >
              <Plus aria-hidden="true" />
              {m.add}
            </Button>
          </form>

          {annotations.length > 0 && (
            <div className="grid gap-2 rounded-lg border p-3">
              <h2 className="text-sm font-semibold">{m.labels}</h2>
              <ul className="grid gap-2">
                {annotations.map(({ index, text }) => (
                  <li key={index} className="flex min-w-0 items-center gap-2">
                    <bdi
                      dir="ltr"
                      className="shrink-0 text-xs text-muted-foreground tabular-nums"
                    >
                      {angleLabel(index)}
                    </bdi>
                    <Input
                      className="min-w-0 flex-1"
                      dir="auto"
                      aria-label={m.label.replace(
                        "{angle}",
                        `\u2066${angleLabel(index)}\u2069`
                      )}
                      value={text}
                      maxLength={maxLabelLength}
                      onChange={(event) => {
                        const value = event.target.value
                        setAnnotations((previous) =>
                          previous.map((label) =>
                            label.index === index
                              ? { index, text: value }
                              : label
                          )
                        )
                      }}
                    />
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="ghost"
                      aria-label={m.remove.replace(
                        "{angle}",
                        `\u2066${angleLabel(index)}\u2069`
                      )}
                      onClick={() =>
                        setAnnotations((previous) =>
                          previous.filter((label) => label.index !== index)
                        )
                      }
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
