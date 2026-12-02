import { useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import {
  beatOptions,
  keyNames,
  maxTempo,
  minTempo,
  type Mode,
  type Progression,
} from "./core/progression"
import type English from "./messages/en.json"

const selectClass =
  "h-10 max-w-full rounded-md border border-input bg-background px-2.5 text-sm focus-visible:outline-2 focus-visible:outline-ring"
const labelClass = "grid gap-1.5 text-sm font-medium"

export function Settings({
  value,
  change,
  messages: m,
  language,
}: {
  value: Progression
  change: (settings: Partial<Progression>) => void
  messages: typeof English
  language: string
}) {
  const [tempoText, setTempoText] = useState<string | null>(null)
  const number = new Intl.NumberFormat(language)
  return (
    <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
      <label className={labelClass}>
        {m.key}
        <select
          className={selectClass}
          dir="ltr"
          value={value.root}
          onChange={(event) =>
            change({ root: Number(event.currentTarget.value) })
          }
        >
          {keyNames[value.mode].map((key, index) => (
            <option key={key} value={index}>
              {key}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClass}>
        {m.scale}
        <select
          className={selectClass}
          value={value.mode}
          onChange={(event) =>
            change({ mode: event.currentTarget.value as Mode })
          }
        >
          <option value="major">{m.major}</option>
          <option value="minor">{m.minor}</option>
        </select>
      </label>
      <label className={labelClass}>
        {m.tempo}
        <Input
          className="h-10 w-24"
          type="number"
          inputMode="numeric"
          dir="ltr"
          min={minTempo}
          max={maxTempo}
          step={1}
          value={tempoText ?? value.tempo}
          onChange={(event) => setTempoText(event.currentTarget.value)}
          onBlur={({ currentTarget: input }) => {
            setTempoText(null)
            if (
              input.value &&
              input.validity.valid &&
              input.valueAsNumber !== value.tempo
            ) {
              change({ tempo: input.valueAsNumber })
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.blur()
          }}
        />
      </label>
      <label className={labelClass}>
        {m.beats}
        <select
          className={selectClass}
          dir="ltr"
          value={value.beats}
          onChange={(event) =>
            change({ beats: Number(event.currentTarget.value) })
          }
        >
          {beatOptions.map((beats) => (
            <option key={beats} value={beats}>
              {number.format(beats)}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
