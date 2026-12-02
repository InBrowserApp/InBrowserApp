import type { RefObject } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { MAX_ENTRANTS } from "./core/plan"
import type { Timing } from "./core/plan"
import type { Messages } from "./messages"

export const DEFAULT_TIMING: Timing = {
  start: null,
  matchLength: 30,
  changeover: 5,
  areas: 2,
}

const TIMING_FIELDS = [
  { name: "matchLength", label: "matchLength", min: 1, max: 1440 },
  { name: "changeover", label: "changeover", min: 0, max: 1440 },
  { name: "areas", label: "venues", min: 1, max: MAX_ENTRANTS / 2 },
] as const

export function TimingFields({
  id,
  startInput,
  startError,
  messages: m,
}: {
  id: string
  startInput: RefObject<HTMLInputElement | null>
  startError: boolean
  messages: Messages
}) {
  const startId = `${id}-start`
  return (
    <fieldset className="grid min-w-0 content-start gap-3">
      <legend className="mb-2 text-sm font-semibold">{m.timing}</legend>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={startId}>{m.startDate}</Label>
        <Input
          ref={startInput}
          id={startId}
          type="datetime-local"
          name="start"
          max="9999-12-31T23:59"
          aria-describedby={`${startId}-hint${startError ? ` ${startId}-error` : ""}`}
          aria-invalid={startError}
          className="h-9 min-w-0 dark:scheme-dark"
        />
        <p id={`${startId}-hint`} className="text-sm text-muted-foreground">
          {m.startHint}
        </p>
        {startError && (
          <p
            id={`${startId}-error`}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.startError}
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 min-[390px]:grid-cols-3">
        {TIMING_FIELDS.map(({ name, label, min, max }) => (
          <div key={name} className="grid min-w-0 content-end gap-2">
            <Label htmlFor={`${id}-${name}`}>{m[label]}</Label>
            <Input
              id={`${id}-${name}`}
              type="number"
              name={name}
              min={min}
              max={max}
              defaultValue={DEFAULT_TIMING[name]}
              required
              className="h-9 min-w-0"
            />
          </div>
        ))}
      </div>
    </fieldset>
  )
}
