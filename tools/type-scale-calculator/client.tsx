import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { defaults, scale, type Field } from "./core/scale"
import type english from "./messages/en.json"

export type Messages = typeof english
const families = { sans: "sans-serif", serif: "serif", mono: "monospace" }
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base font-normal focus-visible:outline-2 focus-visible:outline-ring"
const pair =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const header = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function TypeScaleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [settings, setSettings] = useState(() => defaults(lang))
  const [sample, setSample] = useState("")
  const [font, setFont] = useState<keyof typeof families>("sans")
  const { rows, css, errors, ratio: scaleRatio } = scale(settings, lang)
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <Input
          id={id + key}
          className="h-11 md:text-base"
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          value={settings[key]}
          onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <fieldset
        disabled={!ready}
        aria-label={m.settings}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className={header}>
          <h2 className="font-medium">{m.settings}</h2>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setSettings(defaults(lang))
              setFont("sans")
              setSample("")
            }}
          >
            {m.reset}
          </Button>
        </div>
        <div className={pair}>
          {field("base")}
          {field("root")}
        </div>
        <div className="grid gap-2">
          {field("ratio")}
          <div
            role="group"
            aria-label={m.presets}
            className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6"
          >
            {[1.125, 1.2, 1.25, 1.333, 1.5, 1.618].map((value) => {
              const ratio = value.toLocaleString(lang)
              const active = scaleRatio?.eq(value) ?? false
              return (
                <Button
                  key={value}
                  size="sm"
                  dir="ltr"
                  aria-pressed={active}
                  className="min-h-10 px-1"
                  variant={active ? "default" : "outline"}
                  onClick={() => setSettings({ ...settings, ratio })}
                >
                  {ratio}
                </Button>
              )
            })}
          </div>
        </div>
        <div className={pair}>
          {(["above", "below"] as const).map((key) => (
            <div key={key} className="grid min-w-0">
              <Label className="leading-snug" htmlFor={id + key}>
                {m[key]}
              </Label>
              <select
                id={id + key}
                className={select}
                value={settings[key]}
                onChange={(e) =>
                  setSettings({ ...settings, [key]: Number(e.target.value) })
                }
              >
                {Array.from({ length: 9 }, (_, n) => (
                  <option key={n} value={n}>
                    {n.toLocaleString(lang)}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <div className="grid gap-2 border-t pt-4">
          <Label htmlFor={id + "sample"}>{m.sample}</Label>
          <Input
            id={id + "sample"}
            className="h-11 md:text-base"
            dir="auto"
            autoComplete="off"
            placeholder={m.example}
            maxLength={200}
            value={sample}
            onChange={(e) => setSample(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "font"}>{m.font}</Label>
          <select
            className={select}
            id={id + "font"}
            value={font}
            onChange={(e) => setFont(e.target.value as keyof typeof families)}
          >
            {(["sans", "serif", "mono"] as const).map((key) => (
              <option key={key} value={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </div>
      </fieldset>
      <section className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5">
        <div className={header}>
          <h2 className="font-medium">{m.preview}</h2>
          <ToolCopyButton
            key={css}
            className={action}
            variant="default"
            value={css ?? ""}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {rows ? (
          <>
            {rows.some((r) => Number(r.px) > 96) && (
              <p className="text-sm text-muted-foreground">{m.limit}</p>
            )}
            <dl className="grid min-w-0">
              {rows.map(({ step, px, rem }) => (
                <div
                  key={step}
                  className={`grid min-w-0 gap-1 border-t py-3 ${step === 0 ? "-mx-2 rounded-md bg-muted/60 px-2" : ""}`}
                >
                  <dt className={header + " text-sm"}>
                    <span className="font-medium">
                      {step === 0
                        ? m.zero
                        : m.step.replace("{n}", String(step))}
                    </span>
                    <bdi
                      dir="ltr"
                      className="font-mono text-xs text-muted-foreground sm:text-sm"
                    >
                      {px}px · {rem}rem
                    </bdi>
                  </dt>
                  <dd
                    dir="auto"
                    className="truncate leading-snug"
                    style={{
                      fontFamily: families[font],
                      fontSize: Math.min(96, Number(px)),
                    }}
                  >
                    {sample.trim() || m.example}
                  </dd>
                </div>
              ))}
            </dl>
            <details className="min-w-0 border-t pt-3">
              <summary className="cursor-pointer font-medium">CSS</summary>
              <pre
                dir="ltr"
                className="mt-3 overflow-auto rounded-lg bg-muted p-3 text-sm"
              >
                {css}
              </pre>
            </details>
          </>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {m.prompt}
          </p>
        )}
      </section>
    </div>
  )
}
