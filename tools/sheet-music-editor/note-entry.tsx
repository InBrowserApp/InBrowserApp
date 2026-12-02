import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Plus, Trash2 } from "@workspace/ui/icons"
import {
  lengths,
  octaves,
  pitches,
  pitchLabel,
  type Length,
  type Note,
} from "./core/score"
import type English from "./messages/en.json"

export const pickerClass =
  "h-10 max-w-full rounded-md border border-input bg-background px-2.5 text-sm focus-visible:outline-2 focus-visible:outline-ring"
const durationChoices = Object.keys(lengths) as Length[]

function NoteLength({
  value,
  change,
  messages,
}: {
  value: Length
  change: (value: Length) => void
  messages: typeof English
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      {messages.length}
      <select
        value={value}
        className={pickerClass}
        onChange={(event) => change(event.currentTarget.value as Length)}
      >
        {durationChoices.map((length) => (
          <option key={length} value={length}>
            {messages[length]}
          </option>
        ))}
      </select>
    </label>
  )
}

export function NoteEntry({
  add,
  messages: m,
}: {
  add: (note: Note) => void
  messages: typeof English
}) {
  const [length, setLength] = useState<Length>("quarter")
  const [octave, setOctave] = useState(4)
  return (
    <fieldset className="grid min-w-0 gap-3">
      <legend className="mb-2 text-sm font-semibold">{m.entry}</legend>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <NoteLength value={length} change={setLength} messages={m} />
        <label className="grid gap-1.5 text-sm font-medium">
          {m.octave}
          <select
            dir="ltr"
            value={octave}
            className={pickerClass}
            onChange={(event) => setOctave(Number(event.currentTarget.value))}
          >
            {octaves.map((item) => (
              <option value={item} key={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <div dir="ltr" className="flex flex-wrap gap-1">
          {pitches.map((pitch, index) => (
            <Button
              key={pitch}
              type="button"
              aria-label={pitch + octave}
              size="sm"
              variant={pitch.endsWith("♯") ? "secondary" : "outline"}
              className="min-h-10 min-w-10 font-mono"
              onClick={() => add({ length, pitch: (octave + 1) * 12 + index })}
            >
              {pitch}
            </Button>
          ))}
        </div>
        <Button
          type="button"
          variant="secondary"
          className="min-h-10"
          onClick={() => add({ length, pitch: null })}
        >
          <Plus aria-hidden="true" data-icon="inline-start" />
          {m.rest}
        </Button>
      </div>
    </fieldset>
  )
}

export function EditNote({
  score,
  selected,
  select,
  edit,
  remove,
  messages: m,
  language,
}: {
  score: Note[]
  selected: number | null
  select: (index: number | null) => void
  edit: (note: Note) => void
  remove: () => void
  messages: typeof English
  language: string
}) {
  const note = selected === null ? undefined : score[selected]
  const number = new Intl.NumberFormat(language)
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{m.edit}</legend>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.selectEvent}
          <select
            value={selected ?? ""}
            className={pickerClass}
            onChange={(event) =>
              select(
                event.currentTarget.value
                  ? Number(event.currentTarget.value)
                  : null
              )
            }
          >
            <option value="">—</option>
            {score.map((item, index) => (
              <option key={index} value={index}>
                {m.eventLabel
                  .replace("{number}", number.format(index + 1))
                  .replace(
                    "{pitch}",
                    item.pitch === null ? m.rest : pitchLabel(item.pitch)
                  )}
              </option>
            ))}
          </select>
        </label>
        {note && (
          <>
            <label className="grid gap-1.5 text-sm font-medium">
              {m.note}
              <select
                value={note.pitch ?? "rest"}
                className={pickerClass}
                onChange={(event) =>
                  edit({
                    ...note,
                    pitch:
                      event.currentTarget.value === "rest"
                        ? null
                        : Number(event.currentTarget.value),
                  })
                }
              >
                <option value="rest">{m.rest}</option>
                {octaves.flatMap((octave) =>
                  pitches.map((pitch, index) => (
                    <option
                      value={(octave + 1) * 12 + index}
                      key={pitch + octave}
                    >
                      {pitch}
                      {octave}
                    </option>
                  ))
                )}
              </select>
            </label>
            <NoteLength
              value={note.length}
              change={(length) => edit({ ...note, length })}
              messages={m}
            />
            <Button
              type="button"
              variant="ghost"
              className="min-h-10"
              onClick={remove}
            >
              <Trash2 aria-hidden="true" data-icon="inline-start" />
              {m.remove}
            </Button>
          </>
        )}
      </div>
    </fieldset>
  )
}
