import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser } from "@workspace/ui/icons"
import { convert, units, type Unit } from "./core/level"
import type english from "./messages/en.json"

export type Messages = typeof english
const symbols = { dBu: "dBu", dBV: "dBV", rms: "V RMS", peak: "Vpk", pp: "Vpp" }
const professional = { unit: "dBu", raw: "4" } as const
export default function AudioLevelConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [{ unit, raw }, setInput] = useState<{ unit: Unit; raw: string }>(
    professional
  )
  const output = convert(unit, raw, lang)
  const error = typeof output === "string" ? output : undefined
  const format = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 7,
    useGrouping: false,
  }).format
  const values = typeof output === "object" ? output : undefined
  function value(key: Unit) {
    if (key === unit) return raw
    if (!values) return ""
    const n = values[key]
    if ((key === "dBu" || key === "dBV") && Math.abs(n) < 1e-12) return "0"
    if (Math.abs(n) < 0.001 || Math.abs(n) >= 1e8) return n.toExponential(6)
    return format(n)
  }
  const copy = values
    ? units
        .map((k) => {
          const line = value(k).trim() + " " + symbols[k]
          return lang === "ar" || lang === "he"
            ? "\u2066" + line + "\u2069"
            : line
        })
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium">{m.edit}</p>
        <div className="flex flex-wrap gap-2" dir="ltr">
          <Button variant="outline" onClick={() => setInput(professional)}>
            +4 dBu
          </Button>
          <Button
            variant="outline"
            onClick={() => setInput({ unit: "dBV", raw: "-10" })}
          >
            −10 dBV
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-2 items-start gap-4 md:grid-cols-6">
        {units.map((k) => {
          const level = k === "dBu" || k === "dBV"
          const invalid = k === unit && error
          return (
            <div
              key={k}
              className={
                level
                  ? "grid min-w-0 gap-2 md:col-span-3"
                  : "col-span-2 grid min-w-0 gap-2"
              }
            >
              <Label className="block leading-snug" htmlFor={id + k}>
                {level ? k : m[k]}
              </Label>
              <div className="relative" dir="ltr">
                <Input
                  id={id + k}
                  name={k}
                  ref={k === "dBu" ? first : undefined}
                  className={
                    "h-11 tabular-nums md:text-base" + (level ? "" : " pr-16")
                  }
                  inputMode={level ? "text" : "decimal"}
                  autoComplete="off"
                  value={value(k)}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setInput({
                      unit: k,
                      raw: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                  aria-invalid={!!invalid}
                  aria-describedby={invalid ? id + "error" : undefined}
                />
                {!level && (
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
                    {symbols[k]}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
      {error && (
        <p id={id + "error"} role="alert" className="text-sm text-destructive">
          {m[error]}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            onClick={() => {
              setInput({ unit: "dBu", raw: "" })
              first.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
      </div>
    </div>
  )
}
