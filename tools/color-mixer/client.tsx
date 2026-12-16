import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { mix, parseHex } from "./core/mix"
import type english from "./messages/en.json"

export type Messages = typeof english
const defaults = ["#2563EB", "#EC4899"] as const

export default function ColorMixer({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const formatter = new Intl.NumberFormat(lang, { style: "percent" })
  const share = (value: number) => formatter.format(value / 100)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [first, setFirst] = useState<string>(defaults[0])
  const [second, setSecond] = useState<string>(defaults[1])
  const [percent, setPercent] = useState(50)
  const [linear, setLinear] = useState(false)
  const a = parseHex(first),
    b = parseHex(second)
  const result = a && b && mix(a, b, percent, linear)
  function field(index: 0 | 1) {
    const [value, color, change, label, picker] =
      index === 0
        ? ([first, a, setFirst, m.first, m.pickFirst] as const)
        : ([second, b, setSecond, m.second, m.pickSecond] as const)
    const inputId = id + index
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={inputId}>{label}</Label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            aria-label={picker}
            className="h-11 w-16 cursor-pointer rounded-md border bg-background p-1"
            value={color?.hex ?? defaults[index]}
            disabled={!ready}
            onChange={(e) => change(e.currentTarget.value.toUpperCase())}
          />
          <Input
            dir="ltr"
            id={inputId}
            disabled={!ready}
            value={value}
            placeholder={defaults[index]}
            spellCheck={false}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 font-mono md:text-base"
            aria-invalid={!color}
            aria-describedby={color ? undefined : inputId + "-error"}
            onChange={(e) => change(e.currentTarget.value)}
          />
        </div>
        {!color && (
          <p
            id={inputId + "-error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5">
        {field(0)}
        {field(1)}
        <div className="grid gap-1">
          <div className="flex justify-between gap-2">
            <Label htmlFor={id}>{m.ratio}</Label>
            <span dir="ltr" className="text-sm font-medium tabular-nums">
              {share(percent)}
            </span>
          </div>
          <input
            id={id}
            type="range"
            min={0}
            max={100}
            value={percent}
            aria-valuetext={share(percent)}
            disabled={!ready}
            className="h-8 w-full min-w-0 cursor-pointer accent-primary"
            onChange={(e) => setPercent(e.currentTarget.valueAsNumber)}
          />
        </div>
        <div
          role="group"
          aria-label={m.space}
          className="grid grid-cols-2 gap-2"
        >
          {[false, true].map((mode) => (
            <Button
              key={String(mode)}
              disabled={!ready}
              variant={mode === linear ? "default" : "outline"}
              aria-pressed={mode === linear}
              className="h-auto min-h-11 whitespace-normal"
              onClick={() => setLinear(mode)}
            >
              {mode ? m.linear : m.standard}
            </Button>
          ))}
        </div>
      </div>
      {result && a && b && (
        <>
          <div className="grid min-w-0 grid-rows-[auto_1fr_auto] gap-3 rounded-xl border bg-card p-4 sm:p-5">
            <h2 className="text-sm font-medium">{m.result}</h2>
            <div
              className="min-h-24 rounded-lg border"
              style={{ backgroundColor: result.HEX }}
            />
            <div className="divide-y">
              {Object.entries(result).map(([format, value]) => (
                <div
                  key={format}
                  className="flex items-center justify-between gap-3 py-1"
                >
                  <code
                    dir="ltr"
                    aria-live={format === "HEX" ? "polite" : undefined}
                    className={
                      format === "HEX" ? "text-xl font-semibold" : "text-sm"
                    }
                  >
                    {value}
                  </code>
                  <ToolCopyButton
                    key={value}
                    value={value}
                    size="icon-sm"
                    className="size-10 shrink-0"
                    copyLabel={m.copy.replace("{format}", format)}
                    copiedLabel={m.copied}
                    failedLabel={m.failed}
                  />
                </div>
              ))}
            </div>
          </div>
          <div
            role="group"
            aria-label={m.steps}
            className="grid grid-cols-5 gap-1 sm:gap-2 md:col-span-2"
          >
            {[0, 25, 50, 75, 100].map((step) => {
              const hex = mix(a, b, step, linear).HEX
              return (
                <button
                  type="button"
                  key={step}
                  aria-pressed={step === percent}
                  aria-label={
                    m.choose.replace("{percent}", share(step)) + " · " + hex
                  }
                  onClick={() => setPercent(step)}
                  disabled={!ready}
                  className="grid min-w-0 cursor-pointer gap-2 rounded-lg p-1 text-center text-sm hover:bg-muted aria-pressed:ring-2 aria-pressed:ring-foreground"
                >
                  <span
                    className="h-14 rounded-md border"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-xs whitespace-nowrap sm:text-sm">
                    {share(step)}
                  </span>
                  <span dir="ltr" className="hidden font-mono sm:block">
                    {hex}
                  </span>
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
