import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Slider } from "@workspace/ui/components/ui/slider"
import { RotateCcw } from "@workspace/ui/icons"
import type { VolumeInfo } from "./header"
import type { Messages } from "./types"

export type Coordinates = [number, number, number]
export type Mode = "allPlanes" | "axial" | "coronal" | "sagittal"
const axes = { axial: 2, coronal: 1, sagittal: 0 } as const
const planes = ["axial", "coronal", "sagittal"] as const

function planeName(mode: Mode, orientation: boolean, messages: Messages) {
  return mode === "allPlanes" || orientation
    ? messages[mode]
    : messages.axis.replace("{axis}", String(axes[mode] + 1))
}

export function ViewControls({
  mode,
  orientation,
  messages: m,
  onMode,
  onReset,
}: {
  mode: Mode
  orientation: boolean
  messages: Messages
  onMode: (mode: Mode) => void
  onReset: () => void
}) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2">
      <label className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {m.view}
        <select
          className="h-8 max-w-full rounded-md border bg-background px-2"
          value={mode}
          onChange={(event) => onMode(event.target.value as Mode)}
        >
          {(["allPlanes", ...planes] as const).map((option) => (
            <option key={option} value={option}>
              {planeName(option, orientation, m)}
            </option>
          ))}
        </select>
      </label>
      <DocumentIconButton
        label={m.reset}
        onClick={onReset}
        className="shrink-0"
      >
        <RotateCcw aria-hidden="true" />
      </DocumentIconButton>
    </div>
  )
}

export function VolumeControls({
  mode,
  info,
  slices,
  position,
  messages: m,
  lang,
  onSlice,
}: {
  mode: Mode
  info: VolumeInfo
  slices: Coordinates
  position: Coordinates
  messages: Messages
  lang: string
  onSlice: (axis: number, voxel: number) => void
}) {
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 7 })
  const spacing = info.spacing.every(
    (step) => Number.isFinite(step) && step > 0
  )
    ? info.spacing.map((step) => number.format(step)).join(" × ")
    : null
  return (
    <>
      <div className="grid shrink-0 gap-x-6 gap-y-2 border-t px-3 py-2 sm:auto-cols-fr sm:grid-flow-col">
        {(mode === "allPlanes" ? planes : [mode]).map((plane) => {
          const axis = axes[plane]
          const name = planeName(plane, info.orientation, m)
          const pos = m.slicePosition
            .replace("{current}", number.format(position[axis] + 1))
            .replace("{total}", number.format(slices[axis]))
          return (
            <div key={plane} className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-xs">
                <span>{name}</span>
                <span className="text-muted-foreground tabular-nums">
                  {pos}
                </span>
              </div>
              <Slider
                min={1}
                max={slices[axis]}
                disabled={slices[axis] === 1}
                value={[position[axis] + 1]}
                aria-label={name}
                aria-valuetext={pos}
                onValueChange={([value]) => onSlice(axis, value! - 1)}
                dir="ltr"
                className="h-7"
              />
            </div>
          )
        })}
      </div>
      <div className="shrink-0 border-t px-3 py-2">
        <dl className="flex flex-wrap gap-x-5 gap-y-1 text-xs">
          <div className="flex flex-wrap gap-x-1.5">
            <dt className="text-muted-foreground">{m.dimensions}</dt>
            <dd>
              <bdi className="font-mono">
                {info.dimensions.map((size) => number.format(size)).join(" × ")}
              </bdi>
            </dd>
          </div>
          <div className="flex flex-wrap gap-x-1.5">
            <dt className="text-muted-foreground">{m.spacing}</dt>
            <dd>
              {spacing ? (
                <>
                  <bdi className="font-mono">
                    {spacing}
                    {info.units && ` ${info.units}`}
                  </bdi>
                  {!info.units && (
                    <span className="ms-1.5 text-muted-foreground">
                      {m.unitUnknown}
                    </span>
                  )}
                </>
              ) : (
                m.unknown
              )}
            </dd>
          </div>
        </dl>
        {!info.orientation && (
          <p className="mt-1 text-xs text-muted-foreground">
            {m.orientationUnknown}
          </p>
        )}
      </div>
    </>
  )
}
