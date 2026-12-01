import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Braces, Calculator, Monitor } from "@workspace/ui/icons"

import {
  calculate,
  defaultSettings,
  inputNumber,
  previewAt,
} from "./core/clamp"

import type { OutputUnit, Settings } from "./core/clamp"
import type { Messages } from "./messages"

const endpoints = [
  {
    title: "start",
    fields: [
      ["startWidth", "viewport"],
      ["startSize", "size"],
    ],
  },
  {
    title: "end",
    fields: [
      ["endWidth", "viewport"],
      ["endSize", "size"],
    ],
  },
] as const
const field = "grid min-w-0 grid-rows-[1fr_auto] gap-1.5 text-sm font-medium"

export default function CssClampCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const [settings, setSettings] = useState(defaultSettings)
  const [previewWidth, setPreviewWidth] = useState("768")
  const rootHelp = useId()
  const calculated = calculate(settings)
  const error = "error" in calculated ? calculated.error : undefined
  const result = "css" in calculated ? calculated : undefined
  const width = inputNumber(previewWidth)
  const validWidth = Number.isFinite(width) && width >= 0
  const preview =
    result && previewAt(result, validWidth ? width : result.startWidth)
  const size = validWidth ? preview?.size : undefined
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const widthLabel = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 12,
  })

  function setValue<Key extends keyof Settings>(
    key: Key,
    value: Settings[Key]
  ) {
    setSettings((settings) => ({ ...settings, [key]: value }))
  }

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <ToolPanelCard className="min-w-0">
        <CardHeader className="border-b pb-4">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <Calculator
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.settings}
          </h2>
        </CardHeader>
        <ToolPanelCardContent className="gap-4">
          <div className="grid grid-cols-2 gap-3">
            {endpoints.map(({ title, fields }) => (
              <fieldset
                key={title}
                className="grid min-w-0 gap-3 rounded-lg border p-3"
              >
                <legend className="px-1 text-sm font-medium">
                  {messages[title]}
                </legend>
                {fields.map(([key, label]) => (
                  <label key={key} className={field}>
                    {messages[label]}
                    <Input
                      dir="ltr"
                      type="number"
                      min={0}
                      step="any"
                      value={settings[key]}
                      aria-invalid={
                        error ===
                        (label === "viewport" ? "widthError" : "sizeError")
                      }
                      onChange={(event) =>
                        setValue(key, event.currentTarget.value)
                      }
                    />
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            <label className={field}>
              {messages.outputUnit}
              <select
                value={settings.unit}
                onChange={(event) =>
                  setValue("unit", event.currentTarget.value as OutputUnit)
                }
                className="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 font-mono font-normal focus-visible:outline-2 focus-visible:outline-ring"
              >
                <option value="rem">rem</option>
                <option value="px">px</option>
              </select>
            </label>
            {settings.unit === "rem" && (
              <>
                <label className={field}>
                  {messages.rootFont}
                  <Input
                    dir="ltr"
                    type="number"
                    step="any"
                    min={0}
                    value={settings.rootSize}
                    aria-invalid={error === "rootError"}
                    aria-describedby={rootHelp}
                    onChange={(event) =>
                      setValue("rootSize", event.currentTarget.value)
                    }
                  />
                </label>
                <p
                  id={rootHelp}
                  className="col-start-2 text-xs text-muted-foreground"
                >
                  {messages.rootHelp}
                </p>
              </>
            )}
          </div>
          {error && (
            <p role="status" className="text-sm text-destructive">
              {messages[error]}
            </p>
          )}

          <div className="mt-auto grid gap-2 border-t pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-sm font-medium">
                <Braces
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
                {messages.code}
              </h3>
              <ToolCopyButton
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                value={result?.css ?? ""}
              />
            </div>
            {result ? (
              <pre
                dir="ltr"
                className="overflow-auto rounded-md border bg-muted/30 p-3 font-mono text-sm"
              >
                <code data-testid="clamp-output">{result.css}</code>
              </pre>
            ) : (
              <p className="text-sm text-muted-foreground">{messages.empty}</p>
            )}
          </div>
        </ToolPanelCardContent>
      </ToolPanelCard>

      <ToolPanelCard className="min-w-0">
        <CardHeader className="border-b pb-4">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <Monitor
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.preview}
          </h2>
        </CardHeader>
        <ToolPanelCardContent className="gap-4">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <label className={field}>
              {messages.previewViewport}
              <Input
                dir="ltr"
                className="w-28"
                type="number"
                min={0}
                step="any"
                value={previewWidth}
                aria-invalid={previewWidth !== "" && !validWidth}
                onChange={(event) => setPreviewWidth(event.currentTarget.value)}
              />
            </label>
            <div className="grid gap-1 text-sm">
              <span className="text-muted-foreground">
                {messages.computedSize}
              </span>
              <bdi
                dir="ltr"
                data-testid="computed-size"
                className="text-lg font-semibold tabular-nums"
              >
                {size === undefined ? "—" : `${number.format(size)} px`}
              </bdi>
            </div>
          </div>
          <div dir="ltr" className="grid gap-1">
            <input
              type="range"
              className="h-5 w-full accent-primary"
              aria-label={messages.previewSlider}
              min={result?.startWidth ?? 0}
              max={result?.endWidth ?? 100}
              step="any"
              value={preview?.width ?? 0}
              disabled={!result}
              onChange={(event) => setPreviewWidth(event.currentTarget.value)}
            />
            {result && (
              <div
                aria-hidden="true"
                className="flex items-start justify-between gap-2 text-xs text-muted-foreground tabular-nums"
              >
                <span className="min-w-0 break-all">
                  {widthLabel.format(result.startWidth)} px
                </span>
                <span className="min-w-0 text-right break-all">
                  {widthLabel.format(result.endWidth)} px
                </span>
              </div>
            )}
          </div>
          <div className="grid max-h-64 min-h-40 flex-1 place-items-center overflow-auto rounded-lg border border-primary/15 bg-muted/45 p-4 text-center">
            {size !== undefined && (
              <p
                data-testid="preview-sample"
                className="max-w-full leading-tight font-semibold text-balance break-words"
                style={{ fontSize: size }}
              >
                {messages.sample}
              </p>
            )}
          </div>
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
