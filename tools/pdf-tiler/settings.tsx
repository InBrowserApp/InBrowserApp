import { useId } from "react"

import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Ruler } from "@workspace/ui/icons"

import { paperSizes } from "./core/layout"

import type { Settings } from "./core/layout"
import type { Messages } from "./messages"

export const selectClass =
  "h-9 rounded-md border border-input bg-background px-2.5 text-sm shadow-xs focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none disabled:opacity-50"

export function PrintSettings({
  messages,
  settings,
  onChange,
  disabled,
  error,
}: {
  messages: Messages
  settings: Settings
  onChange: (settings: Settings) => void
  disabled: boolean
  error: string | null
}) {
  const id = useId()
  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    onChange({ ...settings, [key]: value })
  }

  return (
    <Card>
      <CardContent>
        <h2 className="mb-4 flex items-center gap-2 font-heading text-base font-medium">
          <Ruler aria-hidden="true" className="size-4 text-muted-foreground" />
          {messages.settings}
        </h2>
        <fieldset
          className="grid min-w-0 gap-4"
          disabled={disabled}
          aria-label={messages.settings}
        >
          <div className="grid gap-2">
            <Label htmlFor={`${id}-paper`}>{messages.paper}</Label>
            <select
              id={`${id}-paper`}
              className={`${selectClass} w-full`}
              value={settings.paper}
              onChange={(event) =>
                update("paper", event.currentTarget.value as Settings["paper"])
              }
            >
              {Object.keys(paperSizes).map((paper) => (
                <option key={paper} value={paper}>
                  {paper}
                </option>
              ))}
              <option value="custom">{messages.custom}</option>
            </select>
          </div>
          {settings.paper === "custom" ? (
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                id={`${id}-width`}
                label={messages.width}
                value={settings.width}
                onChange={(value) => update("width", value)}
              />
              <NumberField
                id={`${id}-height`}
                label={messages.height}
                value={settings.height}
                onChange={(value) => update("height", value)}
              />
            </div>
          ) : (
            <div className="grid gap-2">
              <Label htmlFor={`${id}-orientation`}>
                {messages.orientation}
              </Label>
              <select
                id={`${id}-orientation`}
                className={`${selectClass} w-full`}
                value={settings.orientation}
                onChange={(event) =>
                  update(
                    "orientation",
                    event.currentTarget.value as Settings["orientation"]
                  )
                }
              >
                <option value="portrait">{messages.portrait}</option>
                <option value="landscape">{messages.landscape}</option>
              </select>
            </div>
          )}
          <NumberField
            id={`${id}-overlap`}
            label={messages.overlap}
            hint={messages.overlapHint}
            value={settings.overlap}
            onChange={(value) => update("overlap", value)}
          />
          <NumberField
            id={`${id}-margin`}
            label={messages.margin}
            hint={messages.marginHint}
            value={settings.margin}
            onChange={(value) => update("margin", value)}
          />
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
          <div className="grid gap-3 border-t pt-4">
            {(["marks", "labels", "calibration"] as const).map((key) => (
              <label
                key={key}
                className="flex cursor-pointer items-start gap-2.5 text-sm leading-5"
              >
                <input
                  type="checkbox"
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                  checked={settings[key]}
                  onChange={(event) => update(key, event.currentTarget.checked)}
                />
                {messages[key]}
              </label>
            ))}
          </div>
        </fieldset>
      </CardContent>
    </Card>
  )
}

function NumberField({
  id,
  label,
  hint,
  value,
  onChange,
}: {
  id: string
  label: string
  hint?: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={id} className="leading-snug">
        {label}
      </Label>
      <Input
        id={id}
        type="number"
        min="0"
        step="any"
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      {hint && (
        <p
          id={`${id}-hint`}
          className="text-xs leading-relaxed text-muted-foreground"
        >
          {hint}
        </p>
      )}
    </div>
  )
}
