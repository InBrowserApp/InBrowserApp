import type { Ref } from "react"

import { Activity, Compass } from "@workspace/ui/icons"

import {
  colorTargets,
  vectorSize,
  waveformHeight,
  waveformWidth,
} from "./scopes"

type PlotProps = {
  canvas: Ref<HTMLCanvasElement>
  title: string
  legend: string
}

const ticks = [100, 75, 50, 25, 0]

export function WaveformPlot({
  canvas,
  title,
  legend,
  locale,
}: PlotProps & { locale: string }) {
  const number = new Intl.NumberFormat(locale)
  return (
    <figure className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card">
      <figcaption className="flex items-center gap-2 border-b px-4 py-3 text-sm font-semibold">
        <Activity className="size-4 shrink-0" aria-hidden="true" />
        {title}
      </figcaption>
      <div
        dir="ltr"
        className="grid flex-1 content-center bg-[#111c27] p-4 text-[#d6e4ef]"
      >
        <div className="grid grid-cols-[2rem_minmax(0,1fr)] py-2.5">
          <div
            aria-hidden="true"
            className="relative text-xs font-medium tabular-nums"
          >
            {ticks.map((tick) => (
              <span
                key={tick}
                style={{ top: `${100 - tick}%` }}
                className="absolute end-2 -translate-y-1/2"
              >
                {number.format(tick)}
              </span>
            ))}
          </div>
          <div className="relative aspect-[16/11] min-h-24 border-x border-[#52677a]">
            {ticks.map((tick) => (
              <span
                key={tick}
                style={{ top: `${100 - tick}%` }}
                aria-hidden="true"
                className="absolute inset-x-0 h-px bg-[#455b6d]"
              />
            ))}
            {[25, 50, 75].map((position) => (
              <span
                key={position}
                style={{ left: `${position}%` }}
                aria-hidden="true"
                className="absolute inset-y-0 w-px bg-[#364959]"
              />
            ))}
            <canvas
              ref={canvas}
              width={waveformWidth}
              height={waveformHeight}
              aria-hidden="true"
              data-scope="waveform"
              className="absolute inset-0 size-full"
            />
          </div>
        </div>
        <p dir="auto" className="mt-2 text-center text-xs">
          {legend}
        </p>
      </div>
    </figure>
  )
}

export function VectorscopePlot({ canvas, title, legend }: PlotProps) {
  return (
    <figure className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card">
      <figcaption className="flex items-center gap-2 border-b px-4 py-3 text-sm font-semibold">
        <Compass className="size-4 shrink-0" aria-hidden="true" />
        {title}
      </figcaption>
      <div className="grid flex-1 content-center bg-[#111c27] p-4 text-[#d6e4ef]">
        <div
          dir="ltr"
          className="relative mx-auto aspect-square w-full max-w-60"
        >
          <div
            aria-hidden="true"
            className="absolute inset-[5%] rounded-full border border-[#52677a]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-[27.5%] rounded-full border border-[#455b6d]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-[5%] top-1/2 h-px bg-[#52677a]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-[5%] left-1/2 w-px bg-[#52677a]"
          />
          <div
            aria-hidden="true"
            className="absolute -top-1 left-1/2 -translate-x-1/2 text-[11px]"
          >
            Cr
          </div>
          <div
            aria-hidden="true"
            className="absolute -end-1 top-1/2 -translate-y-1/2 ps-1 text-[11px]"
          >
            Cb
          </div>
          <canvas
            ref={canvas}
            width={vectorSize}
            height={vectorSize}
            aria-hidden="true"
            data-scope="vectorscope"
            className="absolute inset-0 size-full"
            style={{
              filter:
                "drop-shadow(0 0 1.5px #c0efff) drop-shadow(0 0 1px #c0efff)",
            }}
          />
          {colorTargets.map(({ x, y, label, color }) => (
            <div
              key={label}
              aria-hidden="true"
              className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: `${x * 100}%`, top: `${y * 100}%`, color }}
            >
              <div className="size-2 border border-current" />
              <span className="absolute start-3 text-[11px] font-medium">
                {label}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs">{legend}</p>
      </div>
    </figure>
  )
}
