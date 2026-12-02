import { useId } from "react"
import type { Harmonic } from "./core/wave"
import type English from "./messages/en.json"

export function Waveform({
  samples,
  labels: m,
}: {
  samples: readonly number[]
  labels: typeof English
}) {
  const id = useId()
  const points = samples
    .map(
      (value, index) =>
        `${((index * 480) / (samples.length - 1)).toFixed(2)},${(80 - value * 72).toFixed(2)}`
    )
    .join(" ")

  return (
    <figure aria-labelledby={id} className="grid gap-2">
      <figcaption id={id} className="text-sm font-semibold">
        {m.waveform}
      </figcaption>
      <div
        dir="ltr"
        className="grid grid-cols-[auto_minmax(0,1fr)] items-stretch gap-x-2"
      >
        <div
          aria-hidden="true"
          className="flex flex-col justify-between py-1 text-end text-xs text-muted-foreground tabular-nums"
        >
          <span>+1</span>
          <span>0</span>
          <span>−1</span>
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 480 160"
          preserveAspectRatio="none"
          className="h-32 w-full overflow-visible rounded-lg border bg-background text-sky-700 sm:h-40 dark:text-sky-300"
        >
          <path
            d="M 0 8 H 480 M 0 80 H 480 M 0 152 H 480 M 120 0 V 160 M 240 0 V 160 M 360 0 V 160"
            className="stroke-border"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span />
        <span className="text-center text-xs text-muted-foreground" dir="auto">
          {m.oneCycle}
        </span>
      </div>
    </figure>
  )
}

export function Spectrum({
  harmonics,
  labels: m,
  numbers,
}: {
  harmonics: readonly Harmonic[]
  labels: typeof English
  numbers: Intl.NumberFormat
}) {
  const id = useId()
  return (
    <figure aria-labelledby={id} className="grid gap-2">
      <figcaption id={id} className="text-sm font-semibold">
        {m.spectrum}
      </figcaption>
      <div className="rounded-lg border bg-background px-2 pt-2.5 pb-1.5">
        <div
          dir="ltr"
          aria-hidden="true"
          className="grid grid-cols-8 gap-2 text-center"
        >
          {harmonics.map(({ amplitude }, index) => (
            <div key={index} className="grid gap-1">
              <div className="relative h-14 w-full border-b">
                <div
                  className="absolute inset-x-0 bottom-0 mx-auto w-4/5 max-w-9 rounded-t-sm bg-sky-600 dark:bg-sky-300"
                  style={{ height: `${amplitude}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground tabular-nums">
                {numbers.format(index + 1)}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{m.spectrumCaption}</p>
    </figure>
  )
}
