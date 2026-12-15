import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  durationText,
  formatRate,
  readAmount,
  sizes,
  speeds,
  transferSeconds,
} from "./core/transfer"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function DownloadTimeCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [fields, setFields] = useState({
    size: "10",
    sizeUnit: "GB" as keyof typeof sizes,
    speed: "100",
    speedUnit: "Mbps" as keyof typeof speeds,
  })
  const bits = readAmount(fields.size, sizes[fields.sizeUnit] * 8, lang)
  const rate = readAmount(fields.speed, speeds[fields.speedUnit], lang)
  const seconds = bits && rate ? transferSeconds(bits, rate) : null
  const estimate =
    seconds === null
      ? ""
      : seconds === 0
        ? m.underSecond
        : durationText(seconds, lang)

  function field(key: "size" | "speed") {
    const unit = key === "size" ? "sizeUnit" : "speedUnit"
    const units = key === "size" ? sizes : speeds
    const invalid = !!fields[key].trim() && !(key === "size" ? bits : rate)
    const hint = invalid
      ? id + key + "Error"
      : key === "speed"
        ? id + "hint"
        : undefined
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="text-base leading-snug">
          {m[key]}
        </Label>
        <div className="flex gap-2">
          <Input
            id={id + key}
            className="h-11 tabular-nums rtl:text-right"
            dir="ltr"
            inputMode="decimal"
            value={fields[key]}
            aria-invalid={invalid || undefined}
            aria-describedby={hint}
            onChange={(event) =>
              setFields({ ...fields, [key]: event.currentTarget.value })
            }
          />
          <select
            aria-label={m[unit]}
            dir="ltr"
            className="h-11 w-28 shrink-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            value={fields[unit]}
            onChange={(event) =>
              setFields({ ...fields, [unit]: event.currentTarget.value })
            }
          >
            {Object.keys(units).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        {invalid ? (
          <p id={hint} className="text-sm text-destructive">
            {m.error}
          </p>
        ) : key === "speed" ? (
          <p id={hint} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5">
        {field("size")}
        {field("speed")}
      </div>
      <div className="grid min-w-0 content-evenly gap-5 rounded-xl border bg-muted/40 p-4 [overflow-wrap:anywhere] tabular-nums sm:p-5">
        <div className="border-b pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span id={id + "estimate"} className="font-medium">
              {m.estimate}
            </span>
            <ToolCopyButton
              key={estimate}
              value={estimate}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
              className="min-h-10"
            />
          </div>
          <div role="status" aria-labelledby={id + "estimate"} className="mt-2">
            {bits && rate && seconds === null ? (
              <p className="text-sm text-destructive">{m.tooLong}</p>
            ) : (
              <span className="block text-3xl font-semibold text-balance break-keep">
                {estimate || "—"}
              </span>
            )}
          </div>
        </div>
        <div className="grid min-w-0 gap-1">
          <span className="text-sm text-muted-foreground">{m.equivalent}</span>
          {rate ? (
            <bdi
              dir="ltr"
              className="max-w-full justify-self-start text-lg font-medium"
            >
              {formatRate(rate, "Mbps", lang)} ={" "}
              {formatRate(rate, "MB/s", lang)}
            </bdi>
          ) : (
            "—"
          )}
        </div>
      </div>
    </div>
  )
}
