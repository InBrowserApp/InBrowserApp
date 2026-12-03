import { useId, useMemo, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Slider } from "@workspace/ui/components/ui/slider"
import { ChevronDown, Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import {
  buildCurve,
  curveCsv,
  defaultPK,
  equivalenceStep,
  finalStep,
  type Mode,
} from "./core/titration"
import { Curve, curveSvg } from "./curve"
import type English from "./messages/en.json"
import { NumberField, readField, type Field } from "./number-field"

type Messages = Omit<typeof English, "article">

type Draft = Record<Field, string>

const modes = Object.keys(defaultPK) as Mode[]
const strongFields = [
  "sampleVolume",
  "sampleConcentration",
  "titrantConcentration",
] as const
const weakFields = [...strongFields, "pK"] as const

function defaults(mode: Mode, lang: string): Draft {
  const format = new Intl.NumberFormat(lang)
  const concentration = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 3,
  }).format(0.1)
  return {
    sampleVolume: format.format(25),
    sampleConcentration: concentration,
    titrantConcentration: concentration,
    pK: format.format(defaultPK[mode]),
  }
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [mode, setMode] = useState<Mode>("weakAcid")
  const [draft, setDraft] = useState(() => defaults("weakAcid", lang))
  const [position, setPosition] = useState(0)
  const modeId = useId()
  const volumeFormat = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
  const phFormat = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const fields = mode === "strongAcid" ? strongFields : weakFields
  const values = useMemo(
    () => ({
      sampleVolume: readField(draft.sampleVolume, "sampleVolume", lang),
      sampleConcentration: readField(
        draft.sampleConcentration,
        "sampleConcentration",
        lang
      ),
      titrantConcentration: readField(
        draft.titrantConcentration,
        "titrantConcentration",
        lang
      ),
      pK: readField(draft.pK, "pK", lang),
    }),
    [draft, lang]
  )
  const points = useMemo(() => {
    if (fields.some((key) => values[key] === undefined)) return null
    return buildCurve({
      mode,
      sampleVolume: values.sampleVolume!,
      sampleConcentration: values.sampleConcentration!,
      titrantConcentration: values.titrantConcentration!,
      pK: values.pK ?? 0,
    })
  }, [mode, values, fields])
  const current = points?.[position]
  const equivalent = points?.[equivalenceStep]
  const jumps = [
    { position: 0, label: m.start },
    ...(mode !== "strongAcid"
      ? [{ position: equivalenceStep / 2, label: m.halfEquivalence }]
      : []),
    { position: equivalenceStep, label: m.equivalence },
  ]

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="flex flex-wrap items-end gap-3 border-b p-3 sm:px-5">
        <div className="min-w-0 flex-1 basis-56 sm:max-w-xl">
          <label htmlFor={modeId} className="mb-1.5 block text-sm font-medium">
            {m.mode}
          </label>
          <div className="relative">
            <select
              id={modeId}
              value={mode}
              onChange={(event) => {
                const next = event.currentTarget.value as Mode
                setMode(next)
                setDraft((current) => ({
                  ...current,
                  pK: volumeFormat.format(defaultPK[next]),
                }))
              }}
              className="h-10 w-full appearance-none rounded-md border border-input bg-background ps-3 pe-8 text-sm overflow-ellipsis shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {modes.map((mode) => (
                <option key={mode} value={mode}>
                  {m.presets[mode]}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute inset-e-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-5">
        <div className="grid min-w-0 content-start gap-3">
          <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            <div className="rounded-md bg-muted/45 px-2.5 py-2">
              <dt className="text-xs text-muted-foreground">{m.currentPh}</dt>
              <dd className="font-semibold tabular-nums">
                {current ? phFormat.format(current.ph) : "—"}
              </dd>
            </div>
            <div className="rounded-md bg-muted/45 px-2.5 py-2">
              <dt className="text-xs text-muted-foreground">{m.addedVolume}</dt>
              <dd className="font-semibold tabular-nums">
                <bdi dir="ltr">
                  {current ? `${volumeFormat.format(current.volume)} mL` : "—"}
                </bdi>
              </dd>
            </div>
            <div className="col-span-2 rounded-md bg-muted/45 px-2.5 py-2 sm:col-span-1">
              <dt className="text-xs text-muted-foreground">{m.equivalence}</dt>
              <dd className="font-semibold tabular-nums">
                <bdi dir="ltr">
                  {equivalent
                    ? `${volumeFormat.format(equivalent.volume)} mL · pH ${phFormat.format(equivalent.ph)}`
                    : "—"}
                </bdi>
              </dd>
            </div>
          </dl>

          <Curve
            points={points}
            position={position}
            lang={lang}
            label={m.chart}
            volumeLabel={m.addedVolume}
            onSeek={setPosition}
          />
          <Slider
            dir="ltr"
            min={0}
            max={finalStep}
            disabled={!current}
            value={[position]}
            onValueChange={([step]) => setPosition(step!)}
            aria-label={m.addedVolume}
            aria-valuetext={
              current
                ? `${volumeFormat.format(current.volume)} mL, pH ${phFormat.format(current.ph)}`
                : undefined
            }
            className="px-1 py-2.5"
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {jumps.map(({ position: step, label }) => (
              <Button
                key={step}
                type="button"
                size="sm"
                disabled={!current}
                variant={step === position ? "secondary" : "outline"}
                aria-pressed={step === position}
                onClick={() => setPosition(step)}
              >
                {label}
              </Button>
            ))}
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={!points}
              className="sm:ms-auto"
              onClick={() =>
                downloadBlob(
                  new Blob([curveCsv(points!)], { type: "text/csv" }),
                  "titration-curve.csv"
                )
              }
            >
              <Download aria-hidden="true" />
              {m.download}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!points}
              onClick={() => {
                if (points)
                  downloadBlob(curveSvg(points, lang, m), "titration-curve.svg")
              }}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.downloadSvg}
            </Button>
          </div>
        </div>
        <div className="grid min-w-0 content-start gap-3 self-start rounded-lg border bg-muted/20 p-3 min-[380px]:grid-cols-2 lg:grid-cols-1">
          {fields.map((field) => (
            <NumberField
              key={field}
              field={field}
              label={
                field === "pK"
                  ? mode === "weakAcid"
                    ? m.acidPKa
                    : m.basePKb
                  : m[field]
              }
              value={draft[field]}
              invalid={values[field] === undefined}
              format={volumeFormat.format}
              errorMessage={m.invalid}
              onChange={(value) =>
                setDraft((current) => ({ ...current, [field]: value }))
              }
            />
          ))}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="col-span-full justify-self-start"
            onClick={() => {
              setDraft(defaults(mode, lang))
              setPosition(0)
            }}
          >
            <RotateCcw aria-hidden="true" />
            {m.reset}
          </Button>
        </div>
      </div>
    </div>
  )
}
