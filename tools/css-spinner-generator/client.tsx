import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Pause, Play, RotateCcw } from "@workspace/ui/icons"
import { defaults, styles, markup, stylesheet } from "./core/spinner"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function CssSpinnerGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const colorError = useId()
  const labelError = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [settings, set] = useState(defaults)
  const [label, setLabel] = useState(m.sample)
  const [dark, setDark] = useState(false)
  const [paused, setPaused] = useState(false)
  const css = stylesheet(settings)
  const html = markup(settings.style, label)
  function output(title: string, code: string, copyLabel: string) {
    return (
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{title}</h2>
          <ToolCopyButton
            key={code}
            value={code}
            copyLabel={copyLabel}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        {code && (
          <code
            dir="ltr"
            className="min-w-0 rounded-lg bg-muted/60 p-3 font-mono text-xs whitespace-pre-wrap select-all sm:text-sm"
          >
            {code}
          </code>
        )}
      </section>
    )
  }
  function slider(
    key: "size" | "duration",
    min: number,
    max: number,
    step: number,
    suffix: string
  ) {
    return (
      <label className="grid gap-1 text-sm font-medium">
        <span className={bar}>
          {m[key]}{" "}
          <bdi dir="ltr" className="tabular-nums">
            {settings[key]} {suffix}
          </bdi>
        </span>
        <input
          type="range"
          aria-label={m[key]}
          aria-valuetext={settings[key] + " " + suffix}
          className="h-9 w-full cursor-pointer accent-primary"
          min={min}
          max={max}
          step={step}
          value={settings[key]}
          onChange={(e) => set({ ...settings, [key]: e.target.valueAsNumber })}
        />
      </label>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
        <section className={panel + " md:sticky md:top-4"}>
          <div className={bar}>
            <h2 className="font-medium">{m.preview}</h2>
            <Button
              variant="outline"
              size="sm"
              className={action + " motion-reduce:hidden"}
              disabled={!css || !html}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
              {paused ? m.play : m.pause}
            </Button>
          </div>
          <div
            className={
              "grid min-h-32 min-w-0 grid-cols-1 place-items-center rounded-lg border p-4 md:min-h-64 " +
              (dark ? "bg-slate-950 text-white" : "bg-white text-slate-950")
            }
          >
            {css && html ? (
              <>
                <style>{css.replaceAll("loading-", "iba-loading-")}</style>
                {paused && (
                  <style>
                    {
                      ".iba-loading-status .iba-loading-spinner, .iba-loading-spinner > span { animation-play-state: paused; }"
                    }
                  </style>
                )}
                <div className="iba-loading-status">
                  <span className="iba-loading-spinner" aria-hidden="true">
                    {settings.style !== "ring" && (
                      <>
                        <span />
                        <span />
                        <span />
                      </>
                    )}
                  </span>
                  <span dir="auto">{label.trim()}</span>
                </div>
              </>
            ) : (
              <span aria-hidden="true">—</span>
            )}
          </div>
          <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={dark}
              onChange={(e) => setDark(e.target.checked)}
              className="size-4 accent-primary"
            />
            {m.dark}
          </label>
          <p className="hidden text-sm text-muted-foreground motion-reduce:block">
            {m.reduced}
          </p>
        </section>
        <section className={panel}>
          <div className={bar}>
            <h2 className="font-medium">{m.settings}</h2>
            <Button
              variant="outline"
              size="sm"
              className={action}
              onClick={() => {
                set(defaults)
                setLabel(m.sample)
                setDark(false)
              }}
            >
              <RotateCcw />
              {m.reset}
            </Button>
          </div>
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="mb-2 text-sm font-medium">{m.style}</legend>
            {styles.map((style) => (
              <Button
                key={style}
                variant={style === settings.style ? "default" : "outline"}
                aria-pressed={style === settings.style}
                className={action + " grow"}
                onClick={() => set({ ...settings, style })}
              >
                {m[style]}
              </Button>
            ))}
          </fieldset>
          {slider("size", 16, 96, 1, "px")}
          {slider("duration", 450, 2400, 30, "ms")}
          <div className="grid gap-2">
            <span className="text-sm font-medium">{m.color}</span>
            <div className="flex min-w-0 gap-2">
              <input
                type="color"
                aria-label={m.color}
                className="size-11 shrink-0 cursor-pointer rounded-md border p-1"
                value={css ? settings.color : defaults.color}
                onChange={(e) => set({ ...settings, color: e.target.value })}
              />
              <Input
                dir="ltr"
                aria-label={m.hex}
                className="h-11 min-w-0 font-mono md:text-base"
                autoComplete="off"
                spellCheck={false}
                value={settings.color}
                aria-invalid={!css}
                aria-describedby={css ? undefined : colorError}
                onChange={(e) =>
                  set({ ...settings, color: e.target.value.trim() })
                }
              />
            </div>
            {!css && (
              <p
                id={colorError}
                role="alert"
                className="text-sm text-destructive"
              >
                {m.invalid}
              </p>
            )}
          </div>
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.label}
            <Input
              dir="auto"
              className="h-11 min-w-0 font-normal md:text-base"
              value={label}
              aria-invalid={!html}
              aria-describedby={html ? undefined : labelError}
              onChange={(e) => setLabel(e.target.value)}
            />
          </label>
          {!html && (
            <p
              id={labelError}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.empty}
            </p>
          )}
        </section>
      </div>
      {output("HTML", html, m.copyHtml)}
      {output("CSS", css, m.copyCss)}
    </fieldset>
  )
}
