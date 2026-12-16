import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Minus, Plus, RotateCcw } from "@workspace/ui/icons"
import { compose, controls, origins, reset } from "./core/transform"
import type english from "./messages/en.json"

export type Messages = typeof english

function Preview({
  settings,
  label,
}: {
  settings: ReturnType<typeof compose>
  label: string
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const { transform, transformOrigin, pivot } = settings
  const fit = useCallback(() => {
    const stage = viewport.current!
    const group = scene.current!

    // Scale the scene, leaving the CSS on the example itself untouched.
    group.style.scale = "1"
    const frame = stage.getBoundingClientRect()
    const box = card.current!.getBoundingClientRect()
    const cx = frame.left + frame.width / 2
    const cy = frame.top + frame.height / 2
    const width = Math.max(cx - box.left, box.right - cx, group.offsetWidth / 2)
    const height = Math.max(
      cy - box.top,
      box.bottom - cy,
      group.offsetHeight / 2
    )
    const zoom = Math.min(
      1,
      (frame.width / 2 - 12) / width,
      (frame.height / 2 - 12) / height
    )
    group.style.scale = String(zoom)
    group.style.setProperty("--inverse", String(1 / zoom))
  }, [])
  useLayoutEffect(fit, [fit, transform, transformOrigin])
  useEffect(() => {
    const observer = new ResizeObserver(fit)
    observer.observe(viewport.current!)
    return () => observer.disconnect()
  }, [fit])
  return (
    <div
      ref={viewport}
      dir="ltr"
      role="img"
      aria-label={label}
      className="top-0 z-10 row-start-1 grid h-44 place-items-center overflow-hidden rounded-lg bg-card [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] md:static md:h-72 md:bg-muted/50 [@media(min-height:34rem)]:sticky"
    >
      <div ref={scene} className="relative h-24 w-36">
        <div
          ref={card}
          className="absolute inset-0 overflow-hidden rounded-xl bg-linear-to-b from-indigo-600 via-violet-400 to-orange-200 shadow-md [forced-color-adjust:none]"
          style={{ transform, transformOrigin }}
        >
          <svg viewBox="0 0 144 96" className="size-full" aria-hidden="true">
            <circle cx="103" cy="33" r="16" fill="#ffdf94" />
            <path d="M0 75 39 28 69 65 83 53 144 92V96H0Z" fill="#5246a6" />
            <path d="m26 44 13-16 13 16-9-4-5 4-3-4Z" fill="#e9e6ff" />
            <path d="M0 84Q41 86 80 67T144 57V96H0Z" fill="#312e81" />
          </svg>
        </div>
        <div className="absolute inset-0 rounded-xl [border-width:calc(2px*var(--inverse,1))] border-dashed border-foreground/60" />
        <div
          className="absolute size-3 -translate-x-1/2 -translate-y-1/2 [scale:var(--inverse,1)] rounded-full border-2 border-white bg-rose-500 shadow-sm ring-1 ring-black/50"
          style={pivot}
        />
      </div>
    </div>
  )
}

export default function CssTransformGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const name = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [settings, set] = useState({ ...reset, rotate: 15, x: 24 })
  const transform = compose(settings)
  const { css, transformOrigin } = transform
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="row-start-2 grid min-w-0 gap-2 rounded-xl border bg-card p-4 sm:p-5 md:col-start-2 md:row-start-1"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.controls}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal max-md:scroll-mt-52"
            onClick={() => set(reset)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {controls.map(([key, min, max, step, unit]) => (
          <div key={key} className="grid min-w-0 gap-1 text-sm">
            <label
              htmlFor={name + key}
              className="flex flex-wrap justify-between gap-x-1"
            >
              <span>{m[key]}</span>
              <span dir="ltr" className="font-mono">
                {settings[key]}
                {unit}
              </span>
            </label>
            <div dir="ltr" className="flex items-center gap-2">
              {key === "rotate" && (
                <Button
                  aria-label={m.rotate + " −1°"}
                  variant="outline"
                  size="icon"
                  className="shrink-0 max-md:scroll-mt-52"
                  disabled={settings.rotate === min}
                  onClick={() =>
                    set({ ...settings, rotate: settings.rotate - 1 })
                  }
                >
                  <Minus />
                </Button>
              )}
              <input
                id={name + key}
                type="range"
                aria-label={m[key]}
                aria-valuetext={settings[key] + unit}
                dir="ltr"
                min={min}
                max={max}
                step={step}
                value={settings[key]}
                className="h-8 w-full min-w-0 cursor-pointer accent-primary max-md:scroll-mt-52"
                onChange={(e) =>
                  set({ ...settings, [key]: e.currentTarget.valueAsNumber })
                }
              />
              {key === "rotate" && (
                <Button
                  aria-label={m.rotate + " +1°"}
                  variant="outline"
                  size="icon"
                  className="shrink-0 max-md:scroll-mt-52"
                  disabled={settings.rotate === max}
                  onClick={() =>
                    set({ ...settings, rotate: settings.rotate + 1 })
                  }
                >
                  <Plus />
                </Button>
              )}
            </div>
          </div>
        ))}
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t pt-3">
          <div className="grid gap-1 text-sm">
            <span id={name}>{m.origin}</span>
            <span dir="ltr" className="font-mono text-muted-foreground">
              {transformOrigin}
            </span>
          </div>
          <div
            role="radiogroup"
            aria-labelledby={name}
            dir="ltr"
            className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1"
          >
            {origins.map((key, i) => (
              <label
                key={key}
                title={m[key]}
                className="grid size-9 cursor-pointer place-items-center rounded-md hover:bg-background/60 has-checked:bg-background has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring forced-colors:has-focus-visible:outline"
              >
                <input
                  name={name}
                  aria-label={m[key]}
                  type="radio"
                  className="peer sr-only max-md:scroll-mt-52"
                  checked={settings.origin === i}
                  onChange={() => set({ ...settings, origin: i })}
                />
                <span className="size-2 rounded-full bg-muted-foreground/60 peer-checked:size-3 peer-checked:bg-primary forced-colors:border forced-colors:border-current forced-colors:peer-checked:outline-2 forced-colors:peer-checked:outline-offset-2" />
              </label>
            ))}
          </div>
        </div>
      </fieldset>
      <div className="contents md:col-start-1 md:row-start-1 md:grid md:min-w-0 md:gap-4 md:rounded-xl md:border md:bg-card md:p-5">
        <Preview settings={transform} label={m.preview} />
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <code
          dir="ltr"
          className="min-w-0 font-mono text-sm whitespace-pre-wrap select-all"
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
