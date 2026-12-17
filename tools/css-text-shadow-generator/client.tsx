import { useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, Trash2, ArrowUp, ArrowDown } from "@workspace/ui/icons"
import { presets, soft, shadowValue, type Layer } from "./core/shadow"
import type english from "./messages/en.json"

export type Messages = typeof english
const sliders = [
  { key: "x", min: -24, max: 24, unit: "px" },
  { key: "y", min: -24, max: 24, unit: "px" },
  { key: "blur", min: 0, max: 40, unit: "px" },
  { key: "opacity", min: 0, max: 100, unit: "%" },
] as const

function Color({
  label,
  value,
  change,
}: {
  label: string
  value: string
  change: (color: string) => void
}) {
  return (
    <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium">
      <input
        className="size-10 cursor-pointer rounded-md border p-1"
        type="color"
        value={value}
        onChange={(e) => change(e.target.value)}
      />
      {label}
    </label>
  )
}

export default function CssTextShadowGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(m.sample)
  const [style, setStyle] = useState(presets.soft)
  const [active, setActive] = useState(0)
  const { layers, background, foreground } = style
  const multiple = layers.length > 1
  const layer = layers[active]!
  const shadow = shadowValue(layers)
  const css = "text-shadow: " + shadow + ";"
  function update(patch: Partial<Layer>) {
    setStyle({
      ...style,
      layers: layers.map((item, i) =>
        i === active ? { ...item, ...patch } : item
      ),
    })
  }
  function move(index: number) {
    const next = layers.slice()
    next.splice(active, 1)
    next.splice(index, 0, layer)
    setStyle({ ...style, layers: next })
    setActive(index)
  }
  return (
    <fieldset
      disabled={!ready}
      className="group/shadows grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="flex flex-wrap gap-2 md:col-span-2">
        {(["soft", "glow", "stacked"] as const).map((k) => (
          <Button
            key={k}
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setStyle(presets[k])
              setActive(0)
            }}
          >
            {m[k]}
          </Button>
        ))}
      </div>
      <div className="contents md:grid md:min-w-0 md:content-start md:gap-3">
        <div
          className={
            "top-0 z-10 grid min-h-40 place-items-center overflow-hidden rounded-xl border px-10 py-10 text-center md:min-h-64" +
            (text.length <= 14
              ? " group-has-[:focus-visible]/shadows:static [@media(min-height:36rem)_and_(max-width:47.99rem)]:sticky"
              : "")
          }
          style={{ backgroundColor: background, color: foreground }}
        >
          <span
            role="img"
            aria-label={m.preview}
            dir="auto"
            className="max-w-full min-w-0 leading-tight font-bold whitespace-pre-wrap"
            style={{
              textShadow: shadow,
              fontSize: text.length > 14 ? "1.75rem" : "clamp(2rem,8vw,3.5rem)",
            }}
          >
            {text || m.sample}
          </span>
        </div>
        <label className="grid gap-2 text-sm font-medium">
          {m.text}
          <Input
            dir="auto"
            className="h-11 text-base md:text-base"
            value={text}
            maxLength={48}
            placeholder={m.sample}
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        <div className="flex flex-wrap justify-between gap-2">
          <Color
            label={m.foreground}
            value={foreground}
            change={(foreground) => setStyle({ ...style, foreground })}
          />
          <Color
            label={m.background}
            value={background}
            change={(background) => setStyle({ ...style, background })}
          />
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center gap-2">
          {multiple && (
            <select
              className="h-10 min-w-0 flex-1 basis-28 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              aria-label={m.layer.replace("{index}", String(active + 1))}
              value={active}
              onChange={(e) => setActive(Number(e.target.value))}
            >
              {layers.map((_, i) => (
                <option key={i} value={i}>
                  {m.layer.replace("{index}", String(i + 1))}
                </option>
              ))}
            </select>
          )}
          <div className="flex flex-wrap gap-1">
            <Button
              variant="outline"
              className={
                multiple
                  ? "size-10 p-0"
                  : "h-auto min-h-10 max-w-full whitespace-normal"
              }
              aria-label={m.add}
              title={m.add}
              disabled={layers.length === 4}
              onClick={() => {
                setStyle({ ...style, layers: [...layers, soft] })
                setActive(layers.length)
              }}
            >
              <Plus />
              {!multiple && m.add}
            </Button>
            {multiple && (
              <>
                {" "}
                <Button
                  variant="outline"
                  size="icon"
                  className="size-10"
                  aria-label={m.up}
                  title={m.up}
                  disabled={!active}
                  onClick={() => move(active - 1)}
                >
                  <ArrowUp />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-10"
                  aria-label={m.down}
                  title={m.down}
                  disabled={active === layers.length - 1}
                  onClick={() => move(active + 1)}
                >
                  <ArrowDown />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-10"
                  aria-label={m.remove}
                  title={m.remove}

                  onClick={() => {
                    setStyle({
                      ...style,
                      layers: layers.filter((_, i) => i !== active),
                    })
                    setActive(Math.max(0, active - 1))
                  }}
                >
                  <Trash2 />
                </Button>
              </>
            )}
          </div>
        </div>
        {sliders.map(({ key: k, min, max, unit }) => {
          const display = layer[k] + unit
          return (
            <label key={k} className="grid gap-1 text-sm font-medium">
              <span className="flex justify-between gap-1">
                {m[k]}{" "}
                <bdi className="font-mono tabular-nums" dir="ltr">
                  {display}
                </bdi>
              </span>
              <input
                className="h-7 w-full cursor-pointer"
                type="range"
                dir="ltr"
                aria-label={m[k]}
                aria-valuetext={display}
                min={min}
                max={max}
                value={layer[k]}
                onChange={(e) => update({ [k]: e.target.valueAsNumber })}
              />
            </label>
          )
        })}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Color
            label={m.color}
            value={layer.color}
            change={(color) => update({ color })}
          />
          <code dir="ltr" className="text-sm">
            {layer.color}
          </code>
        </div>
      </div>
      <div className="grid min-w-0 gap-2 rounded-xl border bg-card p-4 md:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">CSS</h2>
          <ToolCopyButton
            key={css}
            value={css}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <code className="text-sm whitespace-pre-wrap" dir="ltr">
          {css}
        </code>
      </div>
    </fieldset>
  )
}
