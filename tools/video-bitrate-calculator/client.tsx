import { useId, useState } from "react"
import type Decimal from "decimal.js"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { blank, calculate, example, times, type Mode } from "./core/bitrate"
import type english from "./messages/en.json"

export type Messages = typeof english

function format(n: Decimal, lang: string, grouped = true) {
  if (n.dp() > 20) return n.toFixed()
  const fmt = new Intl.NumberFormat(lang, {
    maximumFractionDigits: n.dp(),
    useGrouping: grouped,
  })
  return (fmt.format as (value: number | string) => string)(n.toFixed())
}

function sample(mode: Mode) {
  return { ...example, [mode]: "" }
}

export default function VideoBitrateCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [mode, setMode] = useState<Mode>("video")
  const [input, setInput] = useState(() => sample("video"))
  const [derived, setDerived] = useState<Mode>()
  const field = mode === "video" ? "size" : "video"
  const unit = mode === "video" ? "sizeUnit" : "rateUnit"
  const { invalid, timeError, budget, result } = calculate(mode, input, lang)
  const isEmpty =
    !input[field] && !input.audio && times.every((key) => !input[key])
  const copy = result ? format(result[mode], lang, false) : ""
  function update(key: keyof typeof example, value: string) {
    if (field === derived && (key === field || key === unit))
      setDerived(undefined)
    setInput({ ...input, [key]: value })
  }
  function switchMode(next: Mode) {
    if (next === mode) return
    if (!input[mode] || mode === derived) {
      setDerived(mode)
      const units = mode === "video" ? { rateUnit: "kbps" } : { sizeUnit: "MB" }
      setInput({ ...input, [mode]: copy, ...units })
    }
    setMode(next)
  }
  function amount(key: "audio" | Mode) {
    const sound = key === "audio"
    const error = invalid.has(key)
    const label = key === "size" ? m.target : m[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="leading-snug">
          {label}
        </Label>
        <div className="flex items-center gap-2">
          <Input
            className="h-11"
            dir="ltr"
            id={id + key}
            inputMode="decimal"
            value={input[key]}
            aria-invalid={error}
            aria-describedby={
              error ? id + key + "Error" : sound ? id + "hint" : undefined
            }
            onChange={(e) => update(key, e.target.value)}
          />
          {sound ? (
            <span className="w-24 shrink-0 text-center text-sm" dir="ltr">
              kbps
            </span>
          ) : (
            <select
              className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 text-sm dark:scheme-dark"
              aria-label={m[unit]}
              dir="ltr"
              value={input[unit]}
              onChange={(e) => update(unit, e.target.value)}
            >
              {(mode === "video" ? ["MB", "GB"] : ["kbps", "Mbps"]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <span className="text-sm text-destructive" id={id + key + "Error"}>
            {sound ? m.nonnegative : m.positive}
          </span>
        )}
      </div>
    )
  }
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium" id={id}>
            {m.calculate}
          </span>
          <div
            className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
            role="group"
            aria-labelledby={id}
          >
            {(["video", "size"] as const).map((k) => (
              <Button
                key={k}
                type="button"
                aria-pressed={mode === k}
                onClick={() => switchMode(k)}
                variant={mode === k ? "default" : "ghost"}
              >
                {m[k]}
              </Button>
            ))}
          </div>
        </div>
        <fieldset className="grid min-w-0 grid-cols-3 gap-2">
          <legend className="mb-2 text-sm font-medium">{m.duration}</legend>
          {times.map((key) => (
            <div
              key={key}
              className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1"
            >
              <Label
                className="self-end text-xs leading-snug wrap-anywhere text-muted-foreground"
                htmlFor={id + key}
              >
                {m[key]}
              </Label>
              <Input
                id={id + key}
                className="h-11"
                dir="ltr"
                inputMode={key === "seconds" ? "decimal" : "numeric"}
                placeholder="0"
                value={input[key]}
                aria-invalid={timeError}
                aria-describedby={timeError ? id + "time" : undefined}
                onChange={(e) => update(key, e.target.value)}
              />
            </div>
          ))}
          {timeError && (
            <span
              className="col-span-full text-sm text-destructive"
              id={id + "time"}
            >
              {m.timeError}
            </span>
          )}
        </fieldset>
        {amount(field)}
        <div className="grid gap-2">
          {amount("audio")}
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.audioHint}
          </p>
        </div>
        <Button
          className="justify-self-start"
          variant="outline"
          type="button"
          onClick={() => {
            setDerived(undefined)
            setInput(isEmpty ? sample(mode) : blank)
          }}
        >
          {isEmpty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
        <div className="grid gap-3 wrap-anywhere" role="status">
          <h2 className="font-medium">{m[`${mode}Result`]}</h2>
          {result ? (
            <>
              <div className="grid gap-1">
                <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                  {format(result[mode], lang)}{" "}
                  {mode === "video" ? "kbps" : "MB"}
                </bdi>
                <bdi dir="ltr" className="text-sm text-muted-foreground">
                  {format(result[mode].div(1000), lang)}{" "}
                  {mode === "video" ? "Mbps" : "GB"}
                </bdi>
              </div>
              <dl className="grid gap-2 border-t pt-3 text-sm">
                {(["total", "audioSize"] as const).map((k) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2">
                    <dt>{m[k]}</dt>
                    <dd dir="ltr">
                      {format(result[k], lang)} {k === "total" ? "kbps" : "MB"}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p
              className={
                budget
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {budget ? m.budget : m.prompt}
            </p>
          )}
        </div>
        <ToolCopyButton
          key={mode + copy}
          value={copy}
          className="justify-self-start"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          variant="default"
          size="default"
        />
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
    </div>
  )
}
