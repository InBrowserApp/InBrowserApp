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
import { Camera, Check, RefreshCcw } from "@workspace/ui/icons"

import {
  apertureOptions,
  evaluateExposure,
  exercises,
  isoOptions,
  shutterOptions,
} from "./exposure"
import type { Scene, Settings } from "./exposure"
import { ExposureMeter, meterLimit } from "./meter"
import type English from "./messages/en.json"

type Messages = Omit<typeof English, "article">
type Props = {
  messages: Messages
  images: Record<Scene, string>
  lang: string
}

function Setting({
  label,
  value,
  options,
  onChange,
  dir,
  numeric = false,
}: {
  label: string
  value: string
  options: readonly { value: string; label: string }[]
  onChange: (value: string) => void
  dir: "ltr" | "rtl"
  numeric?: boolean
}) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <Select value={value} onValueChange={onChange} dir={dir}>
        <SelectTrigger id={id} className="mt-auto min-h-9 w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectGroup>
            {options.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                <bdi dir={numeric ? "ltr" : "auto"}>{label}</bdi>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

export default function ExposureTrianglePractice({
  messages: m,
  images,
  lang,
}: Props) {
  const [scene, setScene] = useState<Scene>("sports")
  const [settings, setSettings] = useState<Settings>(exercises.sports.initial)
  const [checked, setChecked] = useState(false)
  const exercise = m.exercises[scene]
  const result = evaluateExposure(scene, settings)
  const feedback =
    result.meter !== "matched"
      ? m.adjustExposure
      : result.goalMet
        ? m.success
        : m.adjustTechnique
  const number = new Intl.NumberFormat(lang, { useGrouping: false })
  const signed = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
  })
  const offsetText = `${signed.format(result.offset)} EV`
  const visualOffset = Math.max(
    -meterLimit,
    Math.min(meterLimit, result.offset)
  )
  const brightness = 2 ** (visualOffset / 2.2)
  const dir = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const controls = [
    {
      key: "aperture",
      options: apertureOptions,
      label: (value: number) => `f/${number.format(value)}`,
    },
    {
      key: "shutter",
      options: shutterOptions,
      label: (value: number) =>
        value === 1
          ? `${number.format(1)} s`
          : `${number.format(1)}/${number.format(value)} s`,
    },
    {
      key: "iso",
      options: isoOptions,
      label: (value: number) => number.format(value),
    },
  ] as const

  function selectScene(next: Scene) {
    setScene(next)
    setSettings(exercises[next].initial)
    setChecked(false)
  }

  function update(key: keyof Settings, value: string) {
    setSettings((previous) => ({ ...previous, [key]: Number(value) }))
    setChecked(false)
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-5">
      <div className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 lg:col-start-2 lg:row-start-1">
        <div className="flex flex-col gap-2.5">
          <Setting
            label={m.scene}
            value={scene}
            dir={dir}
            options={(Object.keys(exercises) as Scene[]).map((key) => ({
              value: key,
              label: m.exercises[key].title,
            }))}
            onChange={(next) => selectScene(next as Scene)}
          />
          <p className="text-sm leading-snug text-muted-foreground">
            {exercise.goal}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 border-t pt-4 min-[440px]:grid-cols-3 lg:grid-cols-1">
          {controls.map(({ key, options, label }) => (
            <Setting
              key={key}
              label={m[key]}
              value={String(settings[key])}
              dir={dir}
              numeric
              options={options.map((value) => ({
                value: String(value),
                label: label(value),
              }))}
              onChange={(value) => update(key, value)}
            />
          ))}
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setChecked(true)}
              className="h-auto min-h-9 whitespace-normal"
            >
              <Check data-icon="inline-start" aria-hidden="true" />
              {m.check}
            </Button>
            <Button
              variant="outline"
              onClick={() => selectScene(scene)}
              className="h-auto min-h-9 whitespace-normal"
            >
              <RefreshCcw data-icon="inline-start" aria-hidden="true" />
              {m.reset}
            </Button>
          </div>
          <div role="status">
            {checked && (
              <p className="mt-3 rounded-lg border bg-muted p-3 text-sm">
                {feedback}
              </p>
            )}
          </div>
        </div>
      </div>

      <figure className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#14202d] text-[#f1f5fb] lg:col-start-1 lg:row-start-1">
        <figcaption className="flex items-center gap-2 px-4 pt-4 text-sm font-semibold sm:px-5 sm:pt-5">
          <Camera className="size-4 shrink-0" aria-hidden="true" />
          {m.preview}
        </figcaption>
        <div className="flex flex-col gap-3 px-4 pt-3 pb-4 sm:px-5 sm:pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="text-xs font-medium text-[#c5d4e4]">
              {m.meter}
            </span>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="flex flex-wrap items-baseline gap-2 text-sm"
            >
              {m.meterStates[result.meter]}
              <bdi dir="ltr" className="font-mono text-[#83e1ef]">
                {offsetText}
              </bdi>
            </span>
          </div>
          <ExposureMeter
            label={m.meter}
            offset={visualOffset}
            valueText={offsetText}
            formatTick={(tick) => signed.format(tick)}
          />
        </div>
        <img
          src={images[scene]}
          alt={exercise.imageAlt}
          draggable={false}
          className="aspect-video w-full object-cover"
          style={{ filter: `brightness(${brightness})` }}
        />
      </figure>
    </div>
  )
}
