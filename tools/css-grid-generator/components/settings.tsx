import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronDown, FileCog } from "@workspace/ui/icons"

import { gapValue, presets, trackCounts, trackValue } from "../core/grid"

import type { Axis, Layout } from "../core/grid"
import type { Messages } from "../messages"

type SettingsProps = {
  layout: Layout
  messages: Messages
  onPreset: (preset: Layout) => void
  onCount: (axis: Axis, count: number) => void
  onTrack: (axis: Axis, index: number, value: string) => void
  onGap: (key: "columnGap" | "rowGap", value: string) => void
}

const axes = ["columns", "rows"] as const
const gaps = ["columnGap", "rowGap"] as const
const presetKeys = ["pagePreset", "cardsPreset", "emptyPreset"] as const
const labelStyle =
  "grid min-w-0 grid-rows-[1fr_auto] gap-1.5 text-sm font-medium"

export function Settings({
  layout,
  messages,
  onPreset,
  onCount,
  onTrack,
  onGap,
}: SettingsProps) {
  const invalidTracks = axes.some((axis) =>
    layout[axis].some((value) => trackValue(value) === undefined)
  )
  return (
    <ToolPanelCard className="min-w-0">
      <CardHeader className="border-b pb-4">
        <h2 className="flex items-center gap-2 text-base font-medium">
          <FileCog
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          {messages.settings}
        </h2>
      </CardHeader>
      <ToolPanelCardContent className="gap-4">
        <fieldset className="min-w-0 space-y-2">
          <legend className="text-sm font-medium">{messages.preset}</legend>
          <div className="flex flex-wrap gap-1.5">
            {presetKeys.map((key) => (
              <Button
                key={key}
                type="button"
                size="sm"
                variant={layout === presets[key] ? "secondary" : "outline"}
                aria-pressed={layout === presets[key]}
                onClick={() => onPreset(presets[key])}
              >
                {messages[key]}
              </Button>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-2 gap-3">
          {axes.map((axis) => (
            <label key={axis} className={labelStyle}>
              {messages[axis]}
              <select
                value={layout[axis].length}
                onChange={(event) =>
                  onCount(axis, Number(event.currentTarget.value))
                }
                className="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 font-normal focus-visible:outline-2 focus-visible:outline-ring"
              >
                {trackCounts.map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
          ))}
          {gaps.map((key) => (
            <label key={key} className={labelStyle}>
              {messages[key]}
              <Input
                dir="ltr"
                type="number"
                min={0}
                step="any"
                value={layout[key]}
                aria-invalid={gapValue(layout[key]) === undefined}
                onChange={(event) => onGap(key, event.currentTarget.value)}
              />
            </label>
          ))}
        </div>
        {gaps.some((key) => gapValue(layout[key]) === undefined) && (
          <p role="status" className="text-sm text-destructive">
            {messages.gapError}
          </p>
        )}
        <details className="group border-t pt-3">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            {messages.trackSizes}
            <ChevronDown
              aria-hidden="true"
              className="size-4 text-muted-foreground group-open:rotate-180"
            />
          </summary>
          <p className="mt-2 text-sm text-muted-foreground">
            {messages.trackHint}
          </p>
          <div className="mt-3 grid grid-cols-2 items-start gap-3">
            {axes.map((axis) => (
              <div key={axis} className="grid gap-2">
                {layout[axis].map((value, index) => (
                  <label key={index} className={labelStyle}>
                    {messages[
                      axis === "columns" ? "columnTrack" : "rowTrack"
                    ].replace("{number}", String(index + 1))}
                    <Input
                      dir="ltr"
                      value={value}
                      spellCheck={false}
                      autoCapitalize="none"
                      className="font-mono text-sm"
                      aria-invalid={trackValue(value) === undefined}
                      onChange={(event) =>
                        onTrack(axis, index, event.currentTarget.value)
                      }
                    />
                  </label>
                ))}
              </div>
            ))}
          </div>
        </details>
        {invalidTracks && (
          <p role="status" className="text-sm text-destructive">
            {messages.trackError}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
