import { useId, useRef, useState } from "react"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Folder, Ruler, Sparkles } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { measurePolygons, type Measurements } from "./core/measure"
import type english from "./messages/en.json"

export type Messages = { readonly [Key in keyof typeof english]: string }
type Props = Readonly<{ messages: Messages; lang: string }>
type Form = {
  text: string
  result?: Measurements
  error?: "invalid" | "readError"
  reading?: boolean
}
type Units = { area?: string; perimeter?: string }

const example = `36.17, -5.82
36.33, -5.57
36.25, -5.28
36.03, -5.41
36.02, -5.70`
const areaUnits = { "m²": 1, "km²": 1_000_000, ha: 10_000, ac: 4046.8564224 }
const distanceUnits = { m: 1, km: 1000, ft: 0.3048, mi: 1609.344 }

function Metric({
  label,
  unitLabel,
  amount,
  units,
  unit,
  onUnitChange,
  lang,
}: {
  label: string
  unitLabel: string
  amount: number
  units: Record<string, number>
  unit: string
  onUnitChange: (unit: string) => void
  lang: string
}) {
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 7 })
  return (
    <div className="grid min-w-0 gap-2 rounded-lg border bg-card p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        <select
          aria-label={unitLabel}
          dir="ltr"
          value={unit}
          className="h-9 min-w-16 rounded-md border border-input bg-background px-2 text-sm"
          onChange={(event) => onUnitChange(event.currentTarget.value)}
        >
          {Object.keys(units).map((symbol) => (
            <option key={symbol}>{symbol}</option>
          ))}
        </select>
      </div>
      <output
        className="text-lg font-semibold wrap-anywhere tabular-nums sm:text-2xl"
        aria-label={label}
      >
        <bdi>{number.format(amount / units[unit]!)}</bdi>
      </output>
    </div>
  )
}

function Results({
  result,
  messages: m,
  lang,
  selectedUnits,
  setUnit,
}: Props & {
  result: Measurements
  selectedUnits: Units
  setUnit: (kind: keyof Units, unit: string) => void
}) {
  return (
    <div className="grid min-w-0 gap-3">
      <div className="grid min-w-0 grid-cols-2 gap-3">
        <Metric
          label={m.area}
          unitLabel={m.areaUnit}
          amount={result.area}
          units={areaUnits}
          unit={selectedUnits.area ?? (result.area >= 1_000_000 ? "km²" : "m²")}
          onUnitChange={(unit) => setUnit("area", unit)}
          lang={lang}
        />
        <Metric
          label={m.perimeter}
          unitLabel={m.perimeterUnit}
          amount={result.perimeter}
          units={distanceUnits}
          unit={
            selectedUnits.perimeter ?? (result.perimeter >= 1000 ? "km" : "m")
          }
          onUnitChange={(unit) => setUnit("perimeter", unit)}
          lang={lang}
        />
      </div>
      <OfflineMap messages={m} features={result.features} />
      {result.features.length > 1 && (
        <p className="text-sm text-muted-foreground">
          {m.polygons}{" "}
          <bdi>
            {new Intl.NumberFormat(lang).format(result.features.length)}
          </bdi>
        </p>
      )}
    </div>
  )
}

export default function Client({ messages: m, lang }: Props) {
  const [form, setForm] = useState<Form>({ text: "" })
  const [selectedUnits, setSelectedUnits] = useState<Units>({})
  const upload = useRef<HTMLInputElement>(null)
  const revision = useRef(0)
  const hint = useId()

  function calculate(text: string) {
    revision.current++
    try {
      setForm({ text, result: measurePolygons(text) })
    } catch {
      setForm({ text, error: "invalid" })
    }
  }

  async function open(file: File) {
    const run = ++revision.current
    setForm((current) => ({ text: current.text, reading: true }))
    try {
      const text = await file.text()
      if (run === revision.current) calculate(text)
    } catch {
      if (run === revision.current)
        setForm((current) => ({ text: current.text, error: "readError" }))
    }
  }

  return (
    <div
      className={cn(
        "grid min-w-0 items-start gap-4",
        form.result && "lg:grid-cols-[minmax(16rem,1fr)_minmax(0,2fr)]"
      )}
    >
      <Card className="min-w-0">
        <CardContent className="grid gap-3">
          <input
            ref={upload}
            type="file"
            accept=".geojson,.json,application/geo+json,application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              if (file) void open(file)
              event.currentTarget.value = ""
            }}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              className="min-h-11 whitespace-normal sm:min-h-0"
              onClick={() => upload.current?.click()}
            >
              <Folder aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="min-h-11 whitespace-normal sm:min-h-0"
              onClick={() => calculate(example)}
            >
              <Sparkles aria-hidden="true" />
              {m.example}
            </Button>
          </div>
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.input}
            <Textarea
              dir="ltr"
              rows={7}
              className="field-sizing-fixed resize-y font-mono text-sm font-normal"
              spellCheck={false}
              aria-describedby={hint}
              aria-invalid={form.error === "invalid"}
              value={form.text}
              placeholder={m.placeholder}
              onChange={(event) => {
                revision.current++
                setForm({ text: event.currentTarget.value })
              }}
            />
          </label>
          <p id={hint} className="text-xs text-muted-foreground">
            {m.hint}
          </p>
          {form.reading && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.reading}
            </p>
          )}
          {form.error && (
            <p role="alert" className="text-sm text-destructive">
              {m[form.error]}
            </p>
          )}
          <Button
            type="button"
            className="min-h-11 justify-self-start sm:min-h-0"
            disabled={form.reading || !form.text.trim()}
            onClick={() => calculate(form.text)}
          >
            <Ruler aria-hidden="true" />
            {m.calculate}
          </Button>
        </CardContent>
      </Card>
      {form.result && (
        <Results
          result={form.result}
          messages={m}
          lang={lang}
          selectedUnits={selectedUnits}
          setUnit={(kind, unit) =>
            setSelectedUnits((current) => ({ ...current, [kind]: unit }))
          }
        />
      )}
    </div>
  )
}
