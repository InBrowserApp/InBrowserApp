import { useState, useEffect, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Play, Pause, RotateCcw, RefreshCcw } from "@workspace/ui/icons"
import {
  cssFor,
  frame,
  properties,
  sliders,
  presets,
  easings,
  repeats,
  type Settings,
} from "./core/motion"
import type english from "./messages/en.json"
export type Messages = typeof english
type Preset = keyof typeof presets
const selectClass =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark max-md:scroll-mt-80"
export default function CssAnimationGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  const [preset, setPreset] = useState<Preset>("slide")
  const [settings, setSettings] = useState<Settings>(presets.slide)
  const [selected, setSelected] = useState<"from" | "to">("to")
  const [status, setStatus] = useState<"play" | "pause" | "resume">("play")
  const animation = useRef<Animation | null>(null)
  const tile = useRef<HTMLDivElement>(null)
  const css = cssFor(settings)
  const pose = frame(settings[selected])
  useEffect(() => {
    setReady(true)
    return () => animation.current?.cancel()
  }, [])
  function stopPreview() {
    animation.current?.cancel()
    animation.current = null
    setStatus("play")
  }
  function edit(values: Settings) {
    stopPreview()
    setSettings(values)
  }
  function reset(key: Preset) {
    setPreset(key)
    setSelected("to")
    edit(presets[key])
  }
  function play() {
    animation.current?.cancel()
    const { from, to, repeat, duration, easing } = settings
    const effect = tile.current!.animate([frame(from), frame(to)], {
      duration,
      easing,
      fill: "both",
      iterations: repeat === "once" ? 1 : Infinity,
      direction: repeat === "alternate" ? "alternate" : "normal",
    })
    animation.current = effect
    setStatus("pause")
    effect.onfinish = () => {
      if (animation.current === effect) {
        setSelected("to")
        setStatus("play")
      }
    }
  }
  function toggle() {
    if (status === "play") play()
    else if (status === "pause") {
      animation.current!.pause()
      setStatus("resume")
    } else {
      animation.current!.play()
      setStatus("pause")
    }
  }
  function slider(key: keyof typeof sliders) {
    const [min, max, step, unit] = sliders[key]
    const value =
      key === "duration" ? settings.duration : settings[selected][key]
    return (
      <label key={key} className="grid min-w-0 text-sm font-medium">
        <span className="flex flex-wrap justify-between gap-2">
          {m[key]}
          <bdi dir="ltr" className="font-mono text-muted-foreground">
            {value}
            {unit}
          </bdi>
        </span>
        <input
          aria-label={m[key]}
          aria-valuetext={value + unit}
          type="range"
          className="h-8 w-full min-w-0 cursor-pointer accent-primary max-md:scroll-mt-80"
          dir="ltr"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => {
            const n = e.currentTarget.valueAsNumber
            edit(
              key === "duration"
                ? { ...settings, duration: n }
                : {
                    ...settings,
                    [selected]: { ...settings[selected], [key]: n },
                  }
            )
          }}
        />
      </label>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="row-start-2 grid min-w-0 gap-2 rounded-xl border bg-card p-4 text-sm font-medium sm:p-5 md:col-start-2 md:row-start-1"
      >
        <label className="grid min-w-0 gap-1.5">
          {m.preset}
          <select
            className={selectClass}
            value={preset}
            onChange={(e) => reset(e.target.value as Preset)}
          >
            {(Object.keys(presets) as Preset[]).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <div className="my-1 flex gap-1 rounded-lg bg-muted p-1">
          {(["from", "to"] as const).map((key) => (
            <Button
              key={key}
              variant={key === selected ? "outline" : "ghost"}
              className="h-auto min-h-9 min-w-0 flex-1 whitespace-normal max-md:scroll-mt-80"
              aria-pressed={key === selected}
              onClick={() => {
                stopPreview()
                setSelected(key)
              }}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {properties.map(slider)}
        <div className="grid gap-2 border-t pt-3">
          {slider("duration")}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid min-w-0 content-end gap-1.5">
              {m.easing}
              <select
                className={selectClass}
                dir="ltr"
                value={settings.easing}
                onChange={(e) =>
                  edit({
                    ...settings,
                    easing: e.target.value as Settings["easing"],
                  })
                }
              >
                {easings.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
            <label className="grid min-w-0 content-end gap-1.5">
              {m.repeat}
              <select
                className={selectClass}
                value={settings.repeat}
                onChange={(e) =>
                  edit({
                    ...settings,
                    repeat: e.target.value as Settings["repeat"],
                  })
                }
              >
                {repeats.map((k) => (
                  <option key={k} value={k}>
                    {m[k]}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Button
            variant="outline"
            className="mt-1 h-auto min-h-10 max-w-full whitespace-normal max-md:scroll-mt-80"
            onClick={() => reset(preset)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </fieldset>
      <div className="contents md:col-start-1 md:row-start-1 md:grid md:min-w-0 md:gap-3 md:rounded-xl md:border md:bg-card md:p-5">
        <div className="top-0 z-10 row-start-1 grid min-w-0 gap-2 bg-background pb-2 md:static md:bg-card [@media(min-height:42rem)]:sticky">
          <div
            role="img"
            aria-label={m.preview}
            dir="ltr"
            className="relative grid h-60 place-items-center overflow-hidden rounded-lg border bg-muted/40 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]"
          >
            <div
              style={{
                transform:
                  status === "play" && pose.opacity === 0
                    ? pose.transform
                    : undefined,
              }}
              className="absolute size-16 rounded-2xl border border-dashed border-muted-foreground/50"
            />
            <div
              ref={tile}
              className="size-16 rounded-2xl bg-linear-to-br from-sky-400 via-indigo-500 to-violet-700 shadow-md"
              style={pose}
            >
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path d="M14 34 50 14 36 51 29 36Z" fill="white" />
                <path d="M29 36 50 14 25 33Z" fill="#c7d2fe" />
              </svg>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button
              disabled={!ready}
              onClick={toggle}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            >
              {status === "pause" ? <Pause /> : <Play />}
              {m[status]}
            </Button>
            <Button
              disabled={!ready || status === "play"}
              variant="outline"
              onClick={play}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            >
              <RefreshCcw />
              {m.replay}
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <code
          dir="ltr"
          className="min-w-0 font-mono text-xs whitespace-pre-wrap select-all sm:text-sm"
        >
          {css}
        </code>
        <ToolCopyButton
          key={css}
          value={css}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          disabled={!ready}
          variant="default"
          className="h-auto min-h-10 max-w-full whitespace-normal"
        />
      </div>
    </div>
  )
}
