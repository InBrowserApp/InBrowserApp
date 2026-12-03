import { useId } from "react"

import { Input } from "@workspace/ui/components/ui/input"

import { presets } from "./protocol"
import { formatSize } from "./sizes"
import type { CompressionLevel, CompressionSetting } from "./protocol"
import type englishMessages from "./messages/en.json"

export type CompressionOptions = {
  level: CompressionLevel | "target"
  limit: string
  customKb: string
}

const limits = [500_000, 1_000_000, 2_000_000, 5_000_000]
const levels = [
  ...(Object.keys(presets) as CompressionLevel[]),
  "target",
] as const

export function compressionSetting({
  level,
  limit,
  customKb,
}: CompressionOptions): CompressionSetting | undefined {
  if (level !== "target") return level
  if (limit !== "custom") return { targetBytes: Number(limit) }
  const kb = Number(customKb)
  const targetBytes = kb * 1000
  if (!Number.isInteger(kb) || kb <= 0 || !Number.isSafeInteger(targetBytes))
    return undefined
  return { targetBytes }
}

export function CompressionSettings({
  options,
  onChange,
  busy,
  lang,
  messages,
}: {
  options: CompressionOptions
  onChange: (options: CompressionOptions) => void
  busy: boolean
  lang: string
  messages: typeof englishMessages
}) {
  const levelId = useId()
  const errorId = useId()
  const customInvalid =
    options.customKb !== "" && compressionSetting(options) === undefined

  return (
    <fieldset className="grid min-w-0 gap-2" disabled={busy}>
      <legend className="mb-2 font-semibold">
        {messages.compressionLevel}
      </legend>
      {levels.map((level) => {
        const copy =
          level === "target"
            ? {
                label: messages.fileSizeLimit,
                description: messages.fileSizeLimitHelp,
              }
            : messages.presets[level]
        return (
          <label
            key={level}
            className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 has-checked:border-primary/60 has-checked:bg-primary/5"
          >
            <input
              type="radio"
              className="mt-1 size-4 shrink-0 accent-primary"
              name={levelId}
              checked={options.level === level}
              onChange={() => onChange({ ...options, level })}
            />
            <span className="min-w-0 text-sm text-muted-foreground">
              <span className="mb-0.5 block font-medium text-foreground">
                {copy.label}
              </span>
              {copy.description}
            </span>
          </label>
        )
      })}
      {options.level === "target" && (
        <div className="grid gap-3 rounded-lg bg-muted/40 p-3">
          <label className="grid gap-1.5 font-medium">
            {messages.maximumSize}
            <select
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              value={options.limit}
              onChange={(event) =>
                onChange({ ...options, limit: event.currentTarget.value })
              }
            >
              {limits.map((limit) => (
                <option key={limit} value={limit}>
                  {formatSize(limit, lang)}
                </option>
              ))}
              <option value="custom">{messages.customLimit}</option>
            </select>
          </label>
          {options.limit === "custom" && (
            <div className="grid gap-1.5">
              <label className="grid gap-1.5 font-medium">
                {messages.customSizeKb}
                <Input
                  type="number"
                  dir="ltr"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  className="h-10"
                  value={options.customKb}
                  onChange={(event) =>
                    onChange({
                      ...options,
                      customKb: event.currentTarget.value,
                    })
                  }
                  aria-invalid={customInvalid || undefined}
                  aria-describedby={customInvalid ? errorId : undefined}
                />
              </label>
              {customInvalid && (
                <p id={errorId} className="text-destructive">
                  {messages.invalidLimit}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </fieldset>
  )
}
