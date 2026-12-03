import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowDown, ArrowUp, Ruler, Trash2 } from "@workspace/ui/icons"
import { emptyCalibration } from "./figure"
import type { ReactNode } from "react"
import type { Panel, Calibration, arrangeFigure } from "./figure"
import type English from "./messages/en.json"

export type Messages = typeof English
type Tile = ReturnType<typeof arrangeFigure>["tiles"][number]

const selectClass =
  "h-10 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring sm:h-9"

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function panelName(messages: Messages, letter: string) {
  return messages.panel.replace("{label}", letter)
}

export function FigureControls({
  messages: m,
  tiles,
  selected,
  columns,
  gap,
  onColumns,
  onGap,
  onSelect,
  onMove,
  onRemove,
  onCalibration,
}: {
  messages: Messages
  tiles: Tile[]
  selected: Panel
  columns: number
  gap: number
  onColumns: (columns: number) => void
  onGap: (gap: number) => void
  onSelect: (id: number) => void
  onMove: (direction: -1 | 1) => void
  onRemove: () => void
  onCalibration: (calibration: Calibration) => void
}) {
  const index = tiles.findIndex(({ panel }) => panel.id === selected.id)
  const calibration = selected.calibration ?? emptyCalibration
  const fields = [
    ["pixels", m.referencePixels],
    ["distance", m.knownLength],
    ["length", m.barLength],
  ] as const

  return (
    <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4">
      <div className="grid grid-cols-2 gap-3">
        <Field label={m.columns}>
          <select
            className={selectClass}
            value={columns}
            onChange={(event) => onColumns(Number(event.currentTarget.value))}
          >
            {Array.from({ length: Math.min(4, tiles.length) }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </Field>
        <Field label={m.gap}>
          <Input
            className="h-10 sm:h-9"
            type="number"
            dir="ltr"
            step="1"
            min="0"
            max="60"
            value={gap}
            onChange={(event) =>
              onGap(
                Math.max(0, Math.min(60, Number(event.currentTarget.value)))
              )
            }
          />
        </Field>
      </div>
      <div className="grid min-w-0 gap-2 border-t pt-4">
        <Field label={m.panels}>
          <select
            className={selectClass}
            value={selected.id}
            onChange={(event) => onSelect(Number(event.currentTarget.value))}
          >
            {tiles.map(({ panel, letter }) => (
              <option key={panel.id} value={panel.id}>
                {panelName(m, letter)} · {panel.name}
              </option>
            ))}
          </select>
        </Field>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-10 sm:size-9"
            aria-label={m.earlier}
            title={m.earlier}
            disabled={index === 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-10 sm:size-9"
            aria-label={m.later}
            title={m.later}
            disabled={index === tiles.length - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="ms-auto h-10 sm:h-9"
            onClick={onRemove}
          >
            <Trash2 aria-hidden="true" /> {m.remove}
          </Button>
        </div>
      </div>
      <div className="min-w-0 border-t pt-4">
        <label className="flex min-h-9 items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={calibration.enabled}
            onChange={(event) =>
              onCalibration({
                ...calibration,
                enabled: event.currentTarget.checked,
              })
            }
          />
          <Ruler
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          {m.scaleBar}
        </label>
        {calibration.enabled && (
          <>
            <p className="mt-1 mb-3 text-xs leading-relaxed text-muted-foreground">
              {m.scaleHint}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {fields.map(([key, label]) => (
                <Field key={key} label={label}>
                  <Input
                    className="h-10 sm:h-9"
                    dir="ltr"
                    type="number"
                    step="any"
                    inputMode="decimal"
                    min="0"
                    value={calibration[key]}
                    onChange={(event) =>
                      onCalibration({
                        ...calibration,
                        [key]: event.currentTarget.value,
                      })
                    }
                  />
                </Field>
              ))}
              <Field label={m.unit}>
                <Input
                  className="h-10 sm:h-9"
                  value={calibration.unit}
                  onChange={(event) =>
                    onCalibration({
                      ...calibration,
                      unit: event.currentTarget.value,
                    })
                  }
                />
              </Field>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
