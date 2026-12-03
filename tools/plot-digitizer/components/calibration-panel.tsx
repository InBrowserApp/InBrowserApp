import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Check, MousePointer2, Ruler } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { useId } from "react"
import type { Anchors, Scale, Scales, Tick } from "../core/digitizer"
import type Messages from "../messages/en.json"

type Props = {
  anchors: Anchors
  scales: Scales
  activeTick: Tick | null
  ready: boolean
  error: string | undefined
  messages: typeof Messages
  onSelectTick: (tick: Tick) => void
  onValue: (tick: Tick, value: string) => void
  onScale: (axis: "x" | "y", scale: Scale) => void
  onApply: () => void
}

const axisTicks = { x: ["X1", "X2"], y: ["Y1", "Y2"] } as const

export function CalibrationPanel({
  anchors,
  scales,
  activeTick,
  ready,
  error,
  messages: m,
  onSelectTick,
  onValue,
  onScale,
  onApply,
}: Props) {
  const id = useId()
  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4">
      <div className="space-y-1.5">
        <h2 className="flex items-center gap-2 font-heading text-base font-semibold">
          <Ruler
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          {m.calibration}
        </h2>
        <p className="text-sm text-muted-foreground">{m.calibrationHint}</p>
      </div>
      {(["x", "y"] as const).map((axis) => (
        <fieldset
          key={axis}
          className="min-w-0 space-y-3 rounded-lg border p-3"
        >
          <legend className="px-1 text-sm font-medium">
            {axis === "x" ? m.xAxis : m.yAxis}
          </legend>
          <select
            aria-label={axis === "x" ? m.xAxis : m.yAxis}
            className="h-8 w-full rounded-lg border border-input bg-background px-2 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            value={scales[axis]}
            onChange={(event) =>
              onScale(axis, event.currentTarget.value as Scale)
            }
          >
            <option value="linear">{m.linear}</option>
            <option value="logarithmic">{m.logarithmic}</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            {axisTicks[axis].map((tick) => (
              <div className="min-w-0 space-y-1" key={tick}>
                <Button
                  type="button"
                  variant={activeTick === tick ? "default" : "outline"}
                  aria-pressed={activeTick === tick}
                  className="w-full justify-between"
                  onClick={() => onSelectTick(tick)}
                >
                  <bdi>{tick}</bdi>
                  {anchors[tick].pixel ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <MousePointer2 aria-hidden="true" />
                  )}
                </Button>
                <label htmlFor={`${id}-${tick}`} className="sr-only">
                  {m.tickValue.replace("{point}", tick)}
                </label>
                <Input
                  dir="ltr"
                  id={`${id}-${tick}`}
                  autoComplete="off"
                  spellCheck={false}
                  value={anchors[tick].value}
                  className={cn(
                    "font-mono tabular-nums",
                    error && "focus-visible:ring-destructive/30"
                  )}
                  onChange={(event) => onValue(tick, event.currentTarget.value)}
                />
              </div>
            ))}
          </div>
        </fieldset>
      ))}
      {error && (
        <p role="status" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button
        type="button"
        size="lg"
        disabled={!ready}
        onClick={onApply}
        className="h-auto min-h-9 whitespace-normal"
      >
        <MousePointer2 aria-hidden="true" />
        {m.startPicking}
      </Button>
    </section>
  )
}
