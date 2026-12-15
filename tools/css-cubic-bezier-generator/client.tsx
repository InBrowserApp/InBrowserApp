import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Play } from "@workspace/ui/icons"

import { coordinate, presets } from "./core/curve"
import { CurvePlot } from "./curve-plot"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function CssCubicBezierGenerator({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const [values, setValues] = useState(presets["ease-in-out"])
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const fields = Array.from(node.querySelectorAll("input"))
    if (fields.some((field) => field.value !== field.defaultValue)) {
      setValues(fields.map((field) => field.value))
    }
  }, [])
  const id = useId()
  const tracks = useRef<HTMLDivElement>(null)
  const points = values.map(coordinate)
  const css = points.every(Number.isFinite)
    ? `cubic-bezier(${points.join(", ")})`
    : ""
  // Both runners share the same scale. A Bézier curve stays inside
  // the bounds of its endpoints and control points.
  const low = Math.min(-0.15, points[1] || 0, points[3] || 0)
  const high = Math.max(1.15, points[1] || 0, points[3] || 0)
  const track = {
    marginLeft: `${(-low * 100) / (high - low)}%`,
    width: `${100 / (high - low)}%`,
  }
  function play() {
    tracks.current!.querySelectorAll("[data-runner]").forEach((runner, i) => {
      runner.getAnimations().forEach((animation) => animation.cancel())
      runner.animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(100%)" }],
        { duration: 1200, easing: i === 0 ? css : "linear", fill: "forwards" }
      )
    })
  }
  function change(index: number, ...edits: string[]) {
    const next = [...values]
    next.splice(index, edits.length, ...edits)
    setValues(next)
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid min-w-0 content-center gap-2 rounded-xl border bg-card p-3 sm:p-4">
          <CurvePlot points={points} messages={m} onMove={change} />
          <p className="text-center text-sm text-muted-foreground">{m.drag}</p>
        </div>
        <div
          ref={hydrate}
          className="grid min-w-0 content-center gap-5 rounded-xl border bg-card p-4 sm:p-5"
        >
          <fieldset className="min-w-0">
            <legend className="mb-2 font-medium">{m.presets}</legend>
            <div className="flex flex-wrap gap-2" dir="ltr">
              {Object.entries(presets).map(([name, coords]) => {
                const selected = coords.every((c, i) => Number(c) === points[i])
                return (
                  <Button
                    key={name}
                    type="button"
                    variant={selected ? "default" : "outline"}
                    size="sm"
                    className="min-h-9 font-mono"
                    aria-pressed={selected}
                    onClick={() => setValues(coords)}
                  >
                    {name}
                  </Button>
                )
              })}
            </div>
          </fieldset>
          {[0, 2].map((i) => (
            <fieldset key={i} className="min-w-0">
              <legend className="mb-2 flex items-center gap-2 text-sm font-medium">
                <span
                  className={`inline-grid size-5 shrink-0 place-items-center rounded-full text-xs text-white dark:text-black ${i === 0 ? "bg-blue-600 dark:bg-blue-400" : "bg-orange-600 dark:bg-orange-400"}`}
                >
                  {i / 2 + 1}
                </span>
                {i === 0 ? m.first : m.second}
              </legend>
              <div className="grid grid-cols-2 gap-3" dir="ltr">
                {[i, i + 1].map((k) => (
                  <label
                    key={k}
                    className="flex min-w-0 items-center gap-2 text-sm font-medium"
                  >
                    {k % 2 === 0 ? "X" : "Y"}
                    {i / 2 + 1}
                    <Input
                      value={values[k]}
                      inputMode="decimal"
                      autoComplete="off"
                      className="h-11 tabular-nums md:text-base"
                      aria-invalid={!Number.isFinite(points[k])}
                      aria-describedby={
                        !Number.isFinite(points[k]) ? id : undefined
                      }
                      onChange={(event) => change(k, event.currentTarget.value)}
                    />
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          {!css && (
            <p role="alert" id={id} className="text-sm text-destructive">
              {m.invalid}
            </p>
          )}
          <div className="grid min-w-0 gap-2 border-t pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium">{m.value}</span>
              <ToolCopyButton
                key={css}
                value={css}
                variant="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            </div>
            <code
              dir="ltr"
              className="rounded-md bg-muted p-3 text-sm [overflow-wrap:anywhere]"
            >
              {css || "—"}
            </code>
          </div>
        </div>
      </div>
      <div className="grid gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.preview}</span>
          <Button type="button" disabled={!css} onClick={play}>
            <Play data-icon="inline-start" />
            {m.play}
          </Button>
        </div>
        <div
          ref={tracks}
          key={css}
          className="grid grid-cols-[fit-content(35%)_1fr] items-center gap-x-4 gap-y-3 text-sm [overflow-wrap:anywhere]"
        >
          {[m.custom, m.linear].map((label, i) => (
            <div key={label} className="contents">
              <span>{label}</span>
              <div
                className="overflow-hidden px-2"
                dir="ltr"
                aria-hidden="true"
              >
                <div className="relative flex h-6 items-center" style={track}>
                  <div className="absolute h-0.5 w-full bg-border" />
                  <div className="absolute -end-px h-4 w-0.5 bg-muted-foreground/50" />
                  <div data-runner="" className="w-full">
                    <div
                      className={`size-4 -translate-x-1/2 rounded-full ${i === 0 ? "bg-blue-600 dark:bg-blue-400" : "bg-muted-foreground"}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
