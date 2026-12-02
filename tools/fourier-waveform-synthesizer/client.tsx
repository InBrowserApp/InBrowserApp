import { useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Play, Square } from "@workspace/ui/icons"
import { Spectrum, Waveform } from "./charts"
import {
  createWave,
  presetHarmonics,
  presets,
  type Harmonic,
  type Preset,
} from "./core/wave"
import { HarmonicControls } from "./harmonics"
import { useTone } from "./use-tone"
import type English from "./messages/en.json"

export default function FourierWaveformSynthesizer({
  language,
  messages: m,
}: {
  language: string
  messages: typeof English
}) {
  const [preset, setPreset] = useState<Preset | null>("square")
  const [harmonics, setHarmonics] = useState(() => presetHarmonics("square"))
  const [frequency, setFrequency] = useState(220)
  const numbers = new Intl.NumberFormat(language, { useGrouping: false })
  const wave = useMemo(() => createWave(harmonics), [harmonics])
  const { playing, error, toggle } = useTone(wave, frequency)

  function choosePreset(next: Preset) {
    setPreset(next)
    setHarmonics(presetHarmonics(next))
  }

  function editHarmonic(index: number, field: keyof Harmonic, value: number) {
    setPreset(null)
    setHarmonics((current) =>
      current.map((harmonic, i) =>
        i === index ? { ...harmonic, [field]: value } : harmonic
      )
    )
  }

  return (
    <div className="grid gap-5 rounded-xl border bg-card p-3 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <fieldset className="min-w-0">
          <legend className="mb-1.5 text-sm font-medium">{m.presets}</legend>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((item) => (
              <Button
                key={item}
                type="button"
                variant={preset === item ? "default" : "outline"}
                aria-pressed={preset === item}
                onClick={() => choosePreset(item)}
                className="h-10 px-2 sm:h-9 sm:px-2.5"
              >
                {m[item]}
              </Button>
            ))}
          </div>
        </fieldset>
        <div className="flex w-full max-w-sm flex-wrap items-end gap-3 sm:w-auto">
          <label className="grid min-w-32 flex-1 gap-1 text-sm font-medium sm:min-w-48">
            <span>{m.fundamental}</span>
            <span className="flex min-w-0 items-center gap-2" dir="ltr">
              <input
                type="range"
                min={55}
                max={880}
                step={1}
                value={frequency}
                aria-valuetext={numbers.format(frequency) + " Hz"}
                onChange={(event) => setFrequency(Number(event.target.value))}
                className="h-10 w-0 min-w-0 flex-1 cursor-pointer accent-sky-700 focus-visible:outline-2 focus-visible:outline-ring sm:h-9 dark:accent-sky-300"
              />
              <span
                aria-hidden="true"
                className="min-w-12 shrink-0 text-xs text-muted-foreground tabular-nums"
              >
                {numbers.format(frequency)} Hz
              </span>
            </span>
          </label>
          <Button
            type="button"
            className="h-10 sm:h-9"
            onClick={() => void toggle()}
          >
            {playing ? (
              <Square aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
            {playing ? m.stop : m.play}
          </Button>
        </div>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m.audioError}
        </p>
      )}
      <div className="grid gap-5 border-t pt-4 md:grid-cols-[minmax(0,1fr)_minmax(19rem,0.9fr)] md:grid-rows-[auto_1fr] lg:gap-7">
        <div className="min-w-0 md:col-start-1 md:row-start-1">
          <Waveform samples={wave.samples} labels={m} />
        </div>
        <div className="min-w-0 md:col-start-2 md:row-span-2 md:row-start-1">
          <HarmonicControls
            harmonics={harmonics}
            frequency={frequency}
            labels={m}
            numbers={numbers}
            onChange={editHarmonic}
          />
        </div>
        <div className="min-w-0 md:col-start-1 md:row-start-2">
          <Spectrum harmonics={harmonics} labels={m} numbers={numbers} />
        </div>
      </div>
    </div>
  )
}
