import { useId, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Slider } from "@workspace/ui/components/ui/slider"
import { Scan } from "@workspace/ui/icons"

import {
  focalLengthPresets,
  getFraming,
  longestFocalLength,
  referenceFocalLength,
  sensors,
} from "./optics"
import type { SensorFormat } from "./optics"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "article">
type Props = { messages: Messages; lang: string; scene: string }

export default function FocalLengthSimulator({
  messages: m,
  lang,
  scene,
}: Props) {
  const [format, setFormat] = useState<SensorFormat>("fullFrame")
  const [focalLength, setFocalLength] = useState(24)
  const sensorId = useId()
  const sensor = sensors[format]
  const framing = getFraming(sensor, focalLength)
  const display = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const lens = `${display.format(focalLength)} mm`
  const angles = [
    { name: m.horizontal, value: framing.horizontal },
    { name: m.vertical, value: framing.vertical },
    { name: m.diagonal, value: framing.diagonal },
  ]

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-5">
      <div className="rounded-xl border bg-card p-4 lg:col-start-2 lg:row-start-1">
        <div className="flex flex-col gap-2">
          <label htmlFor={sensorId} className="text-sm font-semibold">
            {m.sensor}
          </label>
          <Select
            dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
            value={format}
            onValueChange={(value) => setFormat(value as SensorFormat)}
          >
            <SelectTrigger id={sensorId} className="h-10 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectGroup>
                {(Object.keys(sensors) as SensorFormat[]).map((key) => (
                  <SelectItem key={key} value={key}>
                    {m.formats[key]}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <span
            dir="ltr"
            className="self-start text-xs text-muted-foreground tabular-nums"
          >
            {display.format(sensor.width)} × {display.format(sensor.height)} mm
          </span>
        </div>
        <div className="mt-5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold">{m.focalLength}</span>
            <output dir="ltr" className="text-sm font-medium tabular-nums">
              {lens}
            </output>
          </div>
          <Slider
            aria-label={m.focalLength}
            aria-valuetext={lens}
            dir="ltr"
            min={referenceFocalLength}
            max={longestFocalLength}
            value={[focalLength]}
            onValueChange={([value]) => setFocalLength(value!)}
            className="py-2.5"
          />
          <div dir="ltr" className="grid grid-cols-7 gap-1">
            {focalLengthPresets.map((preset) => (
              <Button
                key={preset}
                size="sm"
                className="h-8 min-w-0 px-1 tabular-nums"
                variant={preset === focalLength ? "default" : "outline"}
                aria-label={`${display.format(preset)} mm`}
                aria-pressed={preset === focalLength}
                onClick={() => setFocalLength(preset)}
              >
                {display.format(preset)}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <figure className="min-w-0 overflow-hidden rounded-xl border bg-card lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
          <span className="flex items-center gap-2 font-semibold">
            <Scan className="size-4 shrink-0" aria-hidden="true" />
            {m.framing}
          </span>
          <span
            dir="ltr"
            className="shrink-0 text-muted-foreground tabular-nums"
          >
            {lens}
          </span>
        </figcaption>
        <div
          className="relative overflow-hidden bg-muted"
          style={{ aspectRatio: sensor.width / sensor.height }}
        >
          <img
            src={scene}
            alt={m.sceneAlt}
            draggable={false}
            className="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
            style={{ width: `${100 / framing.crop.width}%` }}
          />
        </div>
      </figure>

      <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 lg:col-start-2 lg:row-start-2">
        <div>
          <h2 className="mb-3 text-sm font-semibold">{m.angles}</h2>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-4 lg:grid-cols-2">
            {angles.map(({ name, value }) => (
              <div key={name} className="min-w-0">
                <dt className="text-xs text-muted-foreground">{name}</dt>
                <dd
                  dir="ltr"
                  className="w-fit text-base font-medium tabular-nums"
                >
                  {display.format(value)}°
                </dd>
              </div>
            ))}
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">{m.equivalent}</dt>
              <dd
                dir="ltr"
                className="w-fit text-base font-medium tabular-nums"
              >
                {display.format(framing.equivalent)} mm
              </dd>
            </div>
          </dl>
        </div>
        <figure className="flex items-center gap-3 border-t pt-3">
          <div className="relative aspect-3/2 w-28 shrink-0 overflow-hidden rounded-md bg-muted">
            <img src={scene} alt="" className="h-full w-full object-cover" />
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-amber-300 shadow-[0_0_0_8rem_#0005]"
              style={{
                width: `${framing.crop.width * 100}%`,
                height: `${framing.crop.height * 100}%`,
              }}
            />
          </div>
          <figcaption className="text-xs text-muted-foreground">
            {m.reference}
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
