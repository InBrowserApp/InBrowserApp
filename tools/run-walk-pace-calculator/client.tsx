import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  clock,
  convert,
  distance,
  duration,
  km,
  limits,
  plan,
  type Unit,
} from "./core/pace"
import type english from "./messages/en.json"
export type Messages = typeof english

const races = [
  ["five", 5],
  ["ten", 10],
  ["half", 21.0975],
  ["full", 42.195],
] as const
const selectClass =
  "h-11 rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 dark:scheme-dark"

export default function RunWalkPaceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 6,
  })
  const [unit, setUnit] = useState<Unit>("km")
  const [basis, setBasis] = useState<Unit>("km")
  const [length, setLength] = useState({ text: "5", unit: "km" as Unit })
  const [inputs, setInputs] = useState({
    run: { text: "4:00", pace: "6:00", unit: "km" as Unit },
    walk: { text: "1:00", pace: "12:00", unit: "km" as Unit },
  })
  const course = distance(length.text, length.unit, lang)
  const distanceText =
    course && unit !== length.unit
      ? format.format(course.div(km[unit]).toNumber())
      : length.text
  const paceUnit = basis === "km" ? m.perKm : m.perMi
  function segment(kind: "run" | "walk") {
    const input = inputs[kind]
    const seconds = duration(input.pace, lang, input.unit)
    const pace = seconds ? { seconds, unit: input.unit } : null
    const paceText =
      pace && basis !== pace.unit
        ? clock(convert(pace, basis), true)
        : input.pace
    const interval = duration(input.text, lang)
    const badInterval = !interval && !!input.text.trim()
    const badPace = !pace && !!paceText.trim()
    return { kind, interval, pace, paceText, badInterval, badPace }
  }
  const run = segment("run"),
    walk = segment("walk")
  const legs = [run, walk]
  const result =
    course && run.interval && walk.interval && run.pace && walk.pace
      ? plan(course, run.interval, walk.interval, run.pace, walk.pace, basis)
      : null
  const badDistance = !course && !!length.text.trim()
  const badTime = legs.some((leg) => leg.badInterval || leg.badPace)
  const maxTime = legs.some((leg) => leg.badInterval)
    ? limits.km.seconds
    : limits[basis].seconds
  const range =
    [limits[unit].min, limits[unit].max]
      .map((n) => format.format(n))
      .join(" – ") +
    " " +
    m[unit]
  const metrics = result
    ? ([
        [m.finish, clock(result.finish)],
        [m.average, clock(result.average, true) + " " + paceUnit],
        [m.running, clock(result.running)],
        [m.walking, clock(result.walking)],
        [m.breaks, format.format(result.breaks)],
      ] as const)
    : []
  // Keep the original inputs alongside rounded conversions so a copied plan is reproducible.
  const originalDistance =
    length.unit === unit
      ? ""
      : " (" + length.text.trim() + " " + m[length.unit] + ")"
  const copy = result
    ? [
        m.distance +
          " · " +
          distanceText.trim() +
          " " +
          m[unit] +
          originalDistance,
        ...legs.map(({ kind, interval, pace }) => {
          const source = pace!
          const original =
            source.unit === basis
              ? ""
              : " (" +
                clock(source.seconds, true) +
                " " +
                (source.unit === "km" ? m.perKm : m.perMi) +
                ")"
          return [
            m[kind],
            clock(interval!, true),
            clock(convert(source, basis), true) + " " + paceUnit + original,
          ].join(" · ")
        }),
        ...metrics.map(([label, value]) => label + " · " + value),
      ].join("\n")
    : ""
  return (
    <div
      data-tool="run-walk-pace-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
    >
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <label htmlFor={id} className="font-medium">
            {m.distance}
          </label>
          <span className="flex gap-2">
            <Input
              id={id}
              dir="ltr"
              inputMode="decimal"
              className="h-11 min-w-0 tabular-nums"
              value={distanceText}
              aria-invalid={badDistance}
              aria-describedby={badDistance ? id + "-range" : undefined}
              onChange={(e) => setLength({ text: e.target.value, unit })}
            />
            <select
              aria-label={m.distanceUnit}
              className={selectClass}
              value={unit}
              onChange={(e) => {
                const next = e.target.value as Unit
                if (!course) setLength({ ...length, unit: next })
                setUnit(next)
              }}
            >
              <option value="km">{m.km}</option>
              <option value="mi">{m.mi}</option>
            </select>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {races.map(([key, size]) => (
              <Button
                key={key}
                size="sm"
                variant={course?.eq(size) ? "default" : "outline"}
                aria-pressed={course?.eq(size) ?? false}
                className="min-h-9"
                onClick={() =>
                  setLength({ text: format.format(size), unit: "km" })
                }
              >
                {m[key]}
              </Button>
            ))}
          </div>
          {badDistance && (
            <p
              id={id + "-range"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.distance} · <bdi dir="ltr">{range}</bdi>
            </p>
          )}
        </div>
        <label className="flex items-center justify-between gap-2 font-medium">
          {m.paceUnit}
          <select
            dir="ltr"
            className={selectClass}
            value={basis}
            onChange={(e) => {
              const next = e.target.value as Unit
              setInputs({
                run: run.pace ? inputs.run : { ...inputs.run, unit: next },
                walk: walk.pace ? inputs.walk : { ...inputs.walk, unit: next },
              })
              setBasis(next)
            }}
          >
            <option value="km">{m.perKm}</option>
            <option value="mi">{m.perMi}</option>
          </select>
        </label>
        <div className="grid grid-cols-[fit-content(36%)_repeat(2,minmax(0,1fr))] items-center gap-2 text-sm font-medium">
          <span />
          <span className="text-muted-foreground">{m.duration}</span>
          <span className="text-muted-foreground">{m.pace}</span>
          {legs.map(({ kind, badInterval, badPace, paceText }) => (
            <div key={kind} className="contents">
              <span>{m[kind]}</span>
              <Input
                dir="ltr"
                aria-label={m[kind] + " · " + m.duration}
                className="h-11 min-w-0 px-2 tabular-nums"
                value={inputs[kind].text}
                aria-invalid={badInterval}
                aria-describedby={id + "-hint"}
                onChange={(e) =>
                  setInputs({
                    ...inputs,
                    [kind]: { ...inputs[kind], text: e.target.value },
                  })
                }
              />
              <Input
                dir="ltr"
                aria-label={m[kind] + " · " + m.pace + " (" + paceUnit + ")"}
                className="h-11 min-w-0 px-2 tabular-nums"
                value={paceText}
                aria-invalid={badPace}
                aria-describedby={id + "-hint"}
                onChange={(e) =>
                  setInputs({
                    ...inputs,
                    [kind]: {
                      ...inputs[kind],
                      pace: e.target.value,
                      unit: basis,
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
        <div
          id={id + "-hint"}
          className="grid gap-1 text-sm text-muted-foreground"
        >
          {badTime && (
            <p role="alert" className="text-destructive">
              {m.timeError.replace("{max}", clock(maxTime, true))}
            </p>
          )}
          <p>{m.hint}</p>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <dl className="grid gap-3">
              {metrics.map(([label, value], i) => (
                <div
                  key={label}
                  className={
                    i === 0
                      ? "grid gap-1 border-b pb-4"
                      : "flex flex-wrap items-baseline justify-between gap-2"
                  }
                >
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd
                    dir="ltr"
                    className={
                      i === 0
                        ? "text-3xl font-semibold tabular-nums"
                        : "font-medium tabular-nums"
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
          className="min-h-11"
        />
      </div>
    </div>
  )
}
