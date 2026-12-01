import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { units } from "@workspace/ui/lib/planar-measurement"
import { calibrate } from "./core/calibrate"
import { UnitSelect } from "./unit-select"
import type { Point } from "@workspace/ui/lib/planar-measurement"
import type { Calibration } from "./core/calibrate"
import type English from "./messages/en.json"

export type CalibrationDraft = {
  points: Point[]
  length: string
  unitIndex: number
}

export function CalibrationForm({
  draft,
  messages: m,
  onChange,
  onSave,
  onCancel,
}: {
  draft: CalibrationDraft
  messages: typeof English
  onChange: (draft: CalibrationDraft) => void
  onSave: (calibration: Calibration, unitIndex: number) => void
  onCancel?: () => void
}) {
  const lengthId = useId()
  const nextCalibration = calibrate(
    draft.points,
    Number(draft.length),
    units[draft.unitIndex]!.millimeters
  )
  return (
    <form
      noValidate
      className="grid gap-3 rounded-xl border bg-muted/20 p-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (!nextCalibration) return
        onSave(nextCalibration, draft.unitIndex)
      }}
    >
      <div className="flex flex-wrap items-end gap-2">
        <div className="grid min-w-0 gap-1">
          <label htmlFor={lengthId} className="text-sm font-medium">
            {m.reference}
          </label>
          <Input
            id={lengthId}
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className="h-11 w-28"
            placeholder={m.referencePlaceholder}
            value={draft.length}
            onChange={(event) =>
              onChange({ ...draft, length: event.currentTarget.value })
            }
          />
        </div>
        <UnitSelect
          label={m.referenceUnit}
          messages={m}
          value={draft.unitIndex}
          onChange={(unitIndex) => onChange({ ...draft, unitIndex })}
        />
        <Button type="submit" className="min-h-11" disabled={!nextCalibration}>
          {m.calibrate}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="ghost"
            className="min-h-11"
            onClick={onCancel}
          >
            {m.cancel}
          </Button>
        )}
      </div>
    </form>
  )
}
