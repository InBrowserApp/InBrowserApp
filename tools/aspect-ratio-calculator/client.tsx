import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ArrowLeftRight, X } from "@workspace/ui/icons"
import { aspectRatio, dimension, scaleSize } from "./core/dimensions"
import type english from "./messages/en.json"

export type Messages = typeof english

const presets = [
  ["16", "9"],
  ["4", "3"],
  ["3", "2"],
  ["1", "1"],
  ["4", "5"],
  ["9", "16"],
] as const
type Side = "width" | "height"

function Frame({ width, height }: { width: bigint; height: bigint }) {
  const ratio = Number(width) / Number(height)
  const w = Math.min(280, 156 * ratio)
  const h = Math.min(156, 280 / ratio)
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 180"
      className="h-32 w-full text-sky-700 md:h-48 dark:text-sky-400"
    >
      <g transform={`translate(${(320 - w) / 2} ${(180 - h) / 2})`}>
        <rect
          width={w}
          height={h}
          fill="currentColor"
          fillOpacity=".1"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d={`M ${w / 3} 0 v ${h} M ${(2 * w) / 3} 0 v ${h} M 0 ${h / 3} h ${w} M 0 ${(2 * h) / 3} h ${w}`}
          stroke="currentColor"
          strokeOpacity=".45"
          strokeDasharray="4 3"
        />
      </g>
    </svg>
  )
}

export default function AspectRatioCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [source, setSource] = useState({ width: "1920", height: "1080" })
  const [target, setTarget] = useState<{ side: Side; text: string }>({
    side: "width",
    text: "1280",
  })
  const width = dimension(source.width, lang)
  const height = dimension(source.height, lang)
  const ratio = width && height ? aspectRatio(width, height) : null
  const label = ratio ? `${ratio.width}:${ratio.height}` : ""
  const pixels = dimension(target.text, lang)
  const size = ratio && pixels ? scaleSize(ratio, target.side, pixels) : null
  const copyValue = size ? `${size.width}x${size.height}` : ""
  const format = new Intl.NumberFormat(lang, { useGrouping: false })

  function field(side: Side, output = false) {
    const key = output ? (side === "width" ? "newWidth" : "newHeight") : side
    const fieldId = id + key
    const derived = output && target.side !== side
    const text = output ? target.text : source[side]
    const parsed = output ? pixels : { width, height }[side]
    const invalid = !derived && !!text.trim() && !parsed
    const value = derived ? (size ? format.format(size[side]) : "") : text
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2">
        <Label
          htmlFor={fieldId}
          className="leading-snug [overflow-wrap:anywhere]"
        >
          {m[key]}
        </Label>
        <div>
          <Input
            id={fieldId}
            className="h-11 tabular-nums"
            dir="ltr"
            inputMode="numeric"
            value={value}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? fieldId + "-error" : undefined}
            onChange={(event) => {
              const value = event.currentTarget.value
              if (output) setTarget({ side, text: value })
              else setSource({ ...source, [side]: value })
            }}
          />
          {invalid && (
            <p
              id={fieldId + "-error"}
              className="mt-2 text-sm text-destructive"
            >
              {m.invalid}
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="min-w-0 border-b pb-5">
          <legend className="mb-3 font-medium">{m.source}</legend>
          <div className="grid grid-cols-[1fr_auto_1fr] gap-2">
            {field("width")}
            <Button
              type="button"
              size="icon"
              variant="outline"
              className="col-start-2 row-start-2 size-11"
              aria-label={m.swap}
              title={m.swap}
              onClick={() =>
                setSource({ width: source.height, height: source.width })
              }
            >
              <ArrowLeftRight aria-hidden="true" />
            </Button>
            {field("height")}
          </div>
          <div className="mt-3 grid max-w-xs grid-cols-6 gap-1 sm:gap-2">
            {presets.map(([width, height]) => {
              const preset = `${width}:${height}`
              const selected = label === preset
              return (
                <Button
                  key={preset}
                  type="button"
                  size="sm"
                  className="h-9 px-0 transition-transform"
                  variant={selected ? "default" : "outline"}
                  dir="ltr"
                  aria-pressed={selected}
                  onClick={() => {
                    if (!selected) setSource({ width, height })
                  }}
                >
                  {preset}
                </Button>
              )
            })}
          </div>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="mb-3 font-medium">{m.target}</legend>
          <div className="grid grid-cols-[1fr_auto_1fr] gap-2">
            {field("width", true)}
            <X
              aria-hidden="true"
              className="col-start-2 row-start-2 mx-3 mt-3 size-5 text-muted-foreground"
            />
            {field("height", true)}
          </div>
          <p role="status" className="mt-2 text-sm text-muted-foreground">
            {size?.rounded ? m.rounded : m.hint}
          </p>
        </fieldset>
      </div>
      <div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-medium">
          {m.ratio}
          <bdi
            dir="ltr"
            className="text-2xl font-semibold [overflow-wrap:anywhere] tabular-nums"
          >
            {label || "—"}
          </bdi>
        </div>
        <div className="grid min-h-32 grow place-items-center rounded-lg bg-muted/50">
          {ratio && <Frame {...ratio} />}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <output
            aria-label={m.target}
            dir="ltr"
            className="text-xl font-medium [overflow-wrap:anywhere] tabular-nums"
          >
            {size
              ? `${format.format(size.width)} × ${format.format(size.height)} px`
              : "—"}
          </output>
          <ToolCopyButton
            variant="default"
            key={copyValue}
            value={copyValue}
            className="h-9"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
        </div>
      </div>
    </div>
  )
}
