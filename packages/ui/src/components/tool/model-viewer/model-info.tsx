import { PlyCounts } from "./ply-panel"

import type { LengthUnit } from "../../../lib/model-length-format"
import type { OpenModel } from "./load-model"
import type { ModelViewerMessages } from "./messages"

export function ModelInfo({
  model,
  messages: m,
  unit,
  onUnitChange,
  formatLength,
  numberFormat,
}: {
  model: OpenModel
  messages: ModelViewerMessages
  unit?: LengthUnit
  onUnitChange: (value: LengthUnit) => void
  formatLength: (value: number) => string
  numberFormat: Intl.NumberFormat
}) {
  const sampled = model.las !== undefined && model.las.shown < model.las.points
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-5 gap-y-1 border-t px-3 py-2 text-xs text-muted-foreground">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p>
          {sampled && m.las ? m.las.previewSize : m.overall}{" "}
          <bdi className="font-mono text-foreground" dir="ltr">
            {(["x", "y", "z"] as const).map((axis) => (
              <span key={axis} className="inline-block whitespace-pre">
                {`${axis.toUpperCase()} ${formatLength(model.size[axis])}${axis === "z" ? "" : " · "}`}
              </span>
            ))}
          </bdi>
        </p>
        {model.ply && m.ply && (
          <PlyCounts
            ply={model.ply}
            messages={m.ply}
            numberFormat={numberFormat}
          />
        )}
        {model.las && m.las && (
          <>
            <p>
              {m.las.points}{" "}
              <bdi className="text-foreground tabular-nums">
                {numberFormat.format(model.las.points)}
              </bdi>
            </p>
            {sampled && (
              <p>
                {m.las.shown}{" "}
                <bdi className="text-foreground tabular-nums">
                  {numberFormat.format(model.las.shown)}
                </bdi>
              </p>
            )}
          </>
        )}
        {model.unit ? (
          <select
            aria-label={m.unit}
            value={unit}
            className="h-8 max-w-full rounded-md border border-input bg-background px-2 text-sm text-foreground"
            onChange={(event) =>
              onUnitChange(event.currentTarget.value as LengthUnit)
            }
          >
            <option value="millimeter">{m.millimeters}</option>
            <option value="meter">{m.meters}</option>
            <option value="inch">{m.inches}</option>
          </select>
        ) : (
          <span>{m.fileUnits}</span>
        )}
      </div>
      <p className="hidden pointer-coarse:block">{m.touchControls}</p>
      <p className="pointer-coarse:hidden">{m.controls}</p>
    </div>
  )
}
