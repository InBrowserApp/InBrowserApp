import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  colors,
  contrast,
  markup,
  presets,
  ranges,
  stylesheet,
  validColor,
  type Settings,
} from "./core/btn"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function CssButtonGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(m.sample)
  const [s, set] = useState<Settings>(presets.solid)
  const [hover, setHover] = useState(false)
  const html = markup(text)
  const css = stylesheet(s)
  function output(title: string, code: string, copyLabel: string) {
    return (
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{title}</h2>
          <ToolCopyButton
            key={code}
            value={code}
            copyLabel={copyLabel}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        {code && (
          <code dir="ltr" className="text-sm whitespace-pre-wrap">
            {code}
          </code>
        )}
      </section>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
        <section className="top-0 z-10 grid min-w-0 gap-3 rounded-xl border bg-card p-3 md:top-4 md:p-5 [@media(min-height:42rem)]:sticky">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.preview}</h2>
            <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={hover}
                onChange={(e) => setHover(e.target.checked)}
              />
              {m.hover}
            </label>
          </div>
          <div className="grid max-h-44 min-h-28 min-w-0 grid-cols-1 place-items-center overflow-auto rounded-lg bg-muted/60 p-4 md:max-h-80 md:min-h-56">
            {css && html ? (
              <>
                <style>
                  {css.replaceAll(".custom-button", ".iba-button-preview")}
                </style>
                <button
                  type="button"
                  className="iba-button-preview"
                  dir="auto"
                  style={hover ? { backgroundColor: s.over } : undefined}
                >
                  {text.trim()}
                </button>
              </>
            ) : (
              <p role="alert" className="text-center text-sm text-destructive">
                {!html ? m.empty : m.invalid}
              </p>
            )}
          </div>
          {css && (
            <div className="grid gap-1 text-sm">
              <h3 className="font-medium">
                {m.contrast} · <bdi dir="ltr">AA 4.5:1</bdi>
              </h3>
              {(["fill", "over"] as const).map((key) => {
                const { value, pass } = contrast(s.ink, s[key])
                return (
                  <div
                    key={key}
                    className="flex flex-wrap items-center justify-between gap-x-2"
                  >
                    <span>{key === "fill" ? m.normal : m.hover}</span>
                    <span
                      className={
                        pass
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-destructive"
                      }
                    >
                      <bdi dir="ltr" className="font-mono">
                        {value}:1
                      </bdi>{" "}
                      · {pass ? m.pass : m.fail}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </section>
        <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 md:p-5">
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="mb-2 text-sm font-medium">{m.style}</legend>
            {(Object.keys(presets) as (keyof typeof presets)[]).map((k) => (
              <Button
                key={k}
                variant="outline"
                className="h-auto min-h-10 grow whitespace-normal"
                onClick={() => set(presets[k])}
              >
                <span
                  className="h-4 w-6 rounded border"
                  style={{
                    backgroundColor: presets[k].fill,
                    borderColor: presets[k].edge,
                    borderRadius: presets[k].radius,
                  }}
                />
                {m[k]}
              </Button>
            ))}
          </fieldset>
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.text}
            <Input
              dir="auto"
              value={text}
              maxLength={80}
              aria-invalid={!html}
              onChange={(e) => setText(e.target.value)}
              className="h-10 scroll-mt-96 font-normal md:text-base"
            />
          </label>
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            {colors.map((k) => (
              <div key={k} className="grid min-w-0 content-end gap-1">
                <span className="text-sm font-medium">{m[k]}</span>
                <div className="flex min-w-0 gap-2">
                  <input
                    type="color"
                    className="size-10 shrink-0 cursor-pointer rounded-md border p-1"
                    aria-label={m[k]}
                    value={validColor(s[k]) ? s[k] : "#000000"}
                    onChange={(e) => set({ ...s, [k]: e.target.value })}
                  />
                  <Input
                    className="h-10 min-w-0 scroll-mt-96 px-2 font-mono"
                    dir="ltr"
                    aria-label={m[k] + " HEX"}
                    spellCheck={false}
                    value={s[k]}
                    aria-invalid={!validColor(s[k])}
                    onChange={(e) => set({ ...s, [k]: e.target.value.trim() })}
                  />
                </div>
              </div>
            ))}
          </div>
          {(Object.keys(ranges) as (keyof typeof ranges)[]).map((k) => (
            <label key={k} className="grid min-w-0 text-sm font-medium">
              <span className="flex flex-wrap justify-between gap-x-2">
                {m[k]}
                <bdi className="font-mono text-muted-foreground" dir="ltr">
                  {s[k]}px
                </bdi>
              </span>
              <input
                type="range"
                className="h-8 w-full min-w-0 cursor-pointer accent-primary max-md:scroll-mt-96"
                aria-label={m[k]}
                dir="ltr"
                aria-valuetext={s[k] + "px"}
                min={ranges[k][0]}
                max={ranges[k][1]}
                value={s[k]}
                onChange={(e) => set({ ...s, [k]: e.target.valueAsNumber })}
              />
            </label>
          ))}
        </div>
      </div>
      <div className="grid min-w-0 gap-4">
        {output("HTML", html, m.copyHtml)}
        {output("CSS", css, m.copyCss)}
      </div>
    </fieldset>
  )
}
