import { useId, useState } from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Slider } from "@workspace/ui/components/ui/slider"

import { measureDepth, sensors } from "./optics"
import type { LensSettings, SensorFormat } from "./optics"
import { FocusPreview } from "./preview"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "article">

const apertures = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22]
const initialSettings: LensSettings = {
  aperture: 2.8,
  focalLength: 50,
  focusDistance: 4,
  format: "fullFrame",
}

function CameraSelect({
  label,
  value,
  options,
  dir,
  onChange,
}: {
  label: string
  value: string
  options: readonly { value: string; label: string }[]
  dir: "ltr" | "rtl"
  onChange: (value: string) => void
}) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <Select dir={dir} value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="min-h-9 w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectGroup>
            {options.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

function RangeSetting({
  label,
  value,
  formatted,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  formatted: string
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold">{label}</span>
        <span dir="ltr" className="shrink-0 text-sm tabular-nums">
          {formatted}
        </span>
      </div>
      <Slider
        aria-label={label}
        aria-valuetext={formatted}
        dir="ltr"
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => onChange(next!)}
        className="py-2.5"
      />
    </div>
  )
}

export default function DepthOfFieldSimulator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [settings, setSettings] = useState(initialSettings)
  const values = measureDepth(settings)
  const display = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const dir = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const shallowRange = values.total < 0.01

  function formatDistance(meters: number, unit: "m" | "mm" = "m") {
    return `${display.format(unit === "mm" ? meters * 1000 : meters)} ${unit}`
  }

  function update(patch: Partial<LensSettings>) {
    setSettings((previous) => ({ ...previous, ...patch }))
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-5">
      <div className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 lg:col-start-2 lg:row-start-1">
        <div className="grid gap-3 min-[380px]:grid-cols-2 lg:grid-cols-1">
          <CameraSelect
            label={m.sensor}
            value={settings.format}
            dir={dir}
            options={(Object.keys(sensors) as SensorFormat[]).map((format) => ({
              value: format,
              label: m.formats[format],
            }))}
            onChange={(format) => update({ format: format as SensorFormat })}
          />
          <CameraSelect
            label={m.aperture}
            value={String(settings.aperture)}
            dir={dir}
            options={apertures.map((aperture) => ({
              value: String(aperture),
              label: `f/${display.format(aperture)}`,
            }))}
            onChange={(aperture) => update({ aperture: Number(aperture) })}
          />
        </div>
        <RangeSetting
          label={m.focalLength}
          value={settings.focalLength}
          formatted={`${display.format(settings.focalLength)} mm`}
          min={14}
          max={200}
          step={1}
          onChange={(focalLength) => update({ focalLength })}
        />
        <RangeSetting
          label={m.focusDistance}
          value={settings.focusDistance}
          formatted={formatDistance(settings.focusDistance)}
          min={0.3}
          max={30}
          step={0.1}
          onChange={(focusDistance) => update({ focusDistance })}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1">
        <FocusPreview
          settings={settings}
          messages={m}
          near={values.near}
          far={values.far}
          formatDistance={formatDistance}
          onSelectDistance={(focusDistance) => update({ focusDistance })}
        />
        <div className="rounded-xl border bg-card p-4 sm:p-5">
          <h2 className="mb-3 text-sm font-semibold">{m.range}</h2>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(["near", "far", "total", "hyperfocal"] as const).map((key) => (
              <div key={key}>
                <dt className="text-xs text-muted-foreground">{m[key]}</dt>
                <dd className="text-lg font-medium tabular-nums">
                  {Number.isFinite(values[key]) ? (
                    <bdi dir="ltr">
                      {formatDistance(
                        values[key],
                        shallowRange && key !== "hyperfocal" ? "mm" : "m"
                      )}
                    </bdi>
                  ) : (
                    m.infinity
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
