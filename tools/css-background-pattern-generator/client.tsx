import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, RotateCcw } from "@workspace/ui/icons"
import { initial, background, hex, patterns } from "./core/pattern"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
export default function CssBackgroundPatternGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [s, set] = useState(initial)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const bg = background(s)
  const css = bg ? "background: " + bg + ";" : ""
  const dots = s.pattern === "dots" || s.pattern === "staggered"
  const checker = s.pattern === "checker"
  function color(key: "ink" | "paper") {
    const value = hex(s[key])
    const disabled = key === "paper" && s.transparent
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
          <span className="sr-only"> HEX</span>
        </label>
        <div dir="ltr" className="flex min-w-0 items-center gap-1.5">
          <input
            aria-label={m[key]}
            type="color"
            className="size-10 shrink-0 cursor-pointer rounded-md border p-1 disabled:opacity-40"
            value={value ?? initial[key]}
            disabled={disabled}
            onChange={(e) => set({ ...s, [key]: e.target.value })}
          />
          <Input
            id={id + key}
            autoComplete="off"
            spellCheck={false}
            value={s[key]}
            disabled={disabled}
            className="h-10 min-w-0 px-2 font-mono text-sm"
            onChange={(e) => set({ ...s, [key]: e.target.value })}
            aria-invalid={!disabled && !value}
            aria-describedby={!disabled && !value ? id + "error" : undefined}
          />
        </div>
      </div>
    )
  }
  function slider(
    key: "spacing" | "width" | "angle",
    label: string,
    min: number,
    max: number
  ) {
    const display = s[key] + (key === "angle" ? "°" : " px")
    return (
      <label className="grid min-w-0 gap-1 text-sm font-medium">
        <span className={bar}>
          {label}
          <bdi dir="ltr" className="tabular-nums">
            {display}
          </bdi>
        </span>
        <input
          dir="ltr"
          className="h-7 w-full cursor-pointer accent-primary"
          type="range"
          aria-label={label}
          aria-valuetext={display}
          min={min}
          max={max}
          value={s[key]}
          onChange={(e) => {
            const value = e.target.valueAsNumber
            set({
              ...s,
              [key]: value,
              ...(key === "spacing"
                ? { width: Math.min(s.width, Math.floor(value / 2)) }
                : {}),
            })
          }}
        />
      </label>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <section className="top-0 z-10 grid min-w-0 gap-2 rounded-xl border bg-card p-3 lg:col-start-2 lg:row-start-1 lg:p-4 [@media(max-width:63.99rem)_and_(min-height:42rem)]:sticky">
        <h2 className="font-medium">{m.preview}</h2>
        {bg ? (
          <div
            className="overflow-hidden rounded-lg border"
            style={{
              background: s.transparent
                ? "linear-gradient(90deg, #fafafa 50%, #262626 50%)"
                : undefined,
            }}
          >
            <div
              role="img"
              aria-label={m[s.pattern]}
              className="h-28 lg:h-72"
              style={{ background: bg }}
            />
          </div>
        ) : (
          <p
            id={id + "error"}
            role="alert"
            className="grid h-28 place-content-center text-sm text-destructive lg:h-72"
          >
            {m.hex}
          </p>
        )}
        {s.transparent && (
          <p className="text-xs text-muted-foreground">{m.overlay}</p>
        )}
      </section>
      <div
        className={
          panel +
          " lg:col-start-1 lg:row-span-2 lg:row-start-1 max-lg:[&_button]:scroll-mt-56 max-lg:[&_input]:scroll-mt-56"
        }
      >
        <div className={bar}>
          <h2 className="font-medium">{m.pattern}</h2>
          <Button
            className={button}
            variant="outline"
            onClick={() => set(initial)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2 min-[380px]:grid-cols-3">
          {patterns.map((pattern) => (
            <Button
              key={pattern}
              variant="outline"
              aria-pressed={s.pattern === pattern}
              className="h-auto min-w-0 flex-col justify-start gap-1.5 p-2 text-center whitespace-normal aria-pressed:border-primary aria-pressed:ring-1 aria-pressed:ring-primary"
              onClick={() => set({ ...s, pattern })}
            >
              <span
                className="block h-10 w-full rounded"
                style={{
                  background: background({
                    ...initial,
                    pattern,
                    spacing: pattern === "checker" ? 10 : 16,
                    width:
                      pattern === "dots" || pattern === "staggered" ? 4 : 2,
                  }),
                }}
              />
              {m[pattern]}
            </Button>
          ))}
        </div>
        <div className="grid min-w-0 grid-cols-[1fr_auto] gap-2 min-[460px]:grid-cols-[1fr_auto_1fr] min-[460px]:items-end">
          {color("ink")}
          <Button
            variant="outline"
            size="icon"
            className="size-10 justify-self-center max-[460px]:row-span-2 max-[460px]:self-center max-[460px]:[&_svg]:rotate-90"
            title={m.swap}
            aria-label={m.swap}
            disabled={s.transparent}
            onClick={() => set({ ...s, ink: s.paper, paper: s.ink })}
          >
            <ArrowLeftRight />
          </Button>
          {color("paper")}
        </div>
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-5 shrink-0 accent-primary"
            checked={s.transparent}
            onChange={(e) => set({ ...s, transparent: e.target.checked })}
          />
          {m.transparent}
        </label>
        {slider("spacing", checker ? m.cell : m.spacing, 8, 96)}
        {!checker &&
          slider(
            "width",
            dots ? m.diameter : m.width,
            1,
            Math.floor(s.spacing / 2)
          )}
        {s.pattern === "stripes" && slider("angle", m.angle, 0, 180)}
      </div>
      <section className={panel + " lg:col-start-2 lg:row-start-2"}>
        <div className={bar}>
          <h2 className="font-medium">CSS</h2>
          <ToolCopyButton
            key={css}
            value={css}
            className={button}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {css && (
          <code
            dir="ltr"
            className="block min-w-0 rounded-lg bg-muted p-3 text-sm whitespace-pre-wrap"
          >
            {css}
          </code>
        )}
      </section>
    </fieldset>
  )
}
