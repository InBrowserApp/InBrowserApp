import { useEffect, useId, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { ChartSpline, CircleDot, Download } from "@workspace/ui/icons"
import { PlotChart } from "./chart"
import { decibels, frequencyScale } from "./core/scale"
import type { Network, Trace } from "./core/touchstone"
import { saveChart } from "./save-chart"
import type { Messages } from "./types"

export function Results({
  network,
  filename,
  m,
  lang,
  loading,
}: {
  network: Network
  filename: string
  m: Messages
  lang: string
  loading: boolean
}) {
  const id = useId()
  const area = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [width, setWidth] = useState(760)
  const [kind, setKind] = useState<"magnitude" | "smith">("magnitude")
  const [magnitudeTraces, setMagnitudeTraces] = useState<Trace[]>(
    network.ports === 1 ? ["S11"] : ["S11", "S21"]
  )
  const [smithTraces, setSmithTraces] = useState<Trace[]>(
    network.ports === 1 ? ["S11"] : ["S11", "S22"]
  )
  const [marker, setMarker] = useState(Math.floor(network.points.length / 2))
  const [saveFailed, setSaveFailed] = useState(false)
  const selected = kind === "magnitude" ? magnitudeTraces : smithTraces
  const select = kind === "magnitude" ? setMagnitudeTraces : setSmithTraces
  const available =
    kind === "magnitude" ? network.traces : smithAvailable(network)
  const point = network.points[marker]!
  const { unit, scale } = frequencyScale(network.points.at(-1)!.hz)
  const valueFormat = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const markerFrequency = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
  }).format(point.hz / scale)
  const markerLabel = `${markerFrequency} ${unit}`
  const markerTitle = network.points.length > 1 ? m.marker : m.frequency

  useEffect(() => {
    const element = area.current!
    const observer = new ResizeObserver(([entry]) => {
      if (entry?.contentRect.width)
        setWidth(Math.max(240, Math.floor(entry.contentRect.width)))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  async function download() {
    setSaveFailed(false)
    try {
      await saveChart(
        svg.current!,
        `${filename.replace(/\.[^.]+$/, "")}-${kind}.png`,
        `${markerTitle} · ${markerLabel}`
      )
    } catch {
      setSaveFailed(true)
    }
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["magnitude", ChartSpline],
                ["smith", CircleDot],
              ] as const
            ).map(([view, Icon]) => (
              <Button
                key={view}
                type="button"
                variant={kind === view ? "secondary" : "outline"}
                aria-pressed={kind === view}
                onClick={() => {
                  setKind(view)
                  setSaveFailed(false)
                }}
              >
                <Icon aria-hidden="true" />
                {m[view]}
              </Button>
            ))}
          </div>
          <Button
            type="button"
            disabled={loading}
            onClick={() => void download()}
          >
            <Download aria-hidden="true" />
            {m.download}
          </Button>
        </div>
        {saveFailed && (
          <p role="alert" className="text-sm text-destructive">
            {m.downloadError}
          </p>
        )}
        {available.length > 1 && (
          <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">{m.traces}</legend>
            {available.map((trace) => {
              const active = selected.includes(trace)
              return (
                <Button
                  key={trace}
                  type="button"
                  variant={active ? "secondary" : "outline"}
                  size="sm"
                  className="min-w-11 font-mono"
                  aria-pressed={active}
                  disabled={active && selected.length === 1}
                  onClick={() =>
                    select(
                      available.filter((item) =>
                        item === trace ? !active : selected.includes(item)
                      )
                    )
                  }
                >
                  {trace}
                </Button>
              )
            })}
          </fieldset>
        )}
        <div
          data-view={kind}
          className="grid min-w-0 gap-4 lg:data-[view=smith]:grid-cols-[minmax(0,440px)_minmax(0,20rem)] lg:data-[view=smith]:items-center lg:data-[view=smith]:justify-center"
        >
          <div ref={area} className="min-w-0">
            <PlotChart
              kind={kind}
              network={network}
              selected={selected}
              marker={marker}
              m={m}
              lang={lang}
              width={width}
              svgRef={svg}
            />
          </div>
          <div className="grid min-w-0 gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={id} className="text-sm font-medium">
                {markerTitle}
              </label>
              <bdi className="font-mono text-sm tabular-nums">
                {markerLabel}
              </bdi>
            </div>
            {network.points.length > 1 && (
              <input
                id={id}
                aria-valuetext={markerLabel}
                type="range"
                min="0"
                max={network.points.length - 1}
                step="1"
                value={marker}
                onChange={(event) =>
                  setMarker(event.currentTarget.valueAsNumber)
                }
                className="w-full accent-primary"
              />
            )}
            <dl className="flex flex-wrap gap-x-5 gap-y-2 rounded-lg bg-muted/40 p-3 text-sm">
              {selected.map((trace) => {
                const value = point.values[network.traces.indexOf(trace)]!
                const db = decibels(value)
                const dbText = Number.isFinite(db)
                  ? valueFormat.format(db)
                  : m.zeroMagnitude
                const angle = valueFormat.format(
                  Math.atan2(value[1], value[0]) * (180 / Math.PI)
                )
                return (
                  <div key={trace} className="flex items-baseline gap-2">
                    <dt className="font-medium">{trace}</dt>
                    <dd>
                      <bdi className="font-mono text-xs text-muted-foreground">
                        {dbText} dB ∠ {angle}°
                      </bdi>
                    </dd>
                  </div>
                )
              })}
            </dl>
            <p className="text-xs text-muted-foreground">
              {m.reference}{" "}
              <bdi dir="ltr">
                {network.reference
                  .map((ohms) => `${valueFormat.format(ohms)} Ω`)
                  .join(" / ")}
              </bdi>
            </p>
          </div>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

function smithAvailable(network: Network): Trace[] {
  return network.ports === 1 ? ["S11"] : ["S11", "S22"]
}
