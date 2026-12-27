import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, type Period } from "./core/dose"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank: Period = { level: "", hours: "", minutes: "" }
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 whitespace-normal"

export default function NoiseExposureCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const next = useRef(1)
  const [periods, setPeriods] = useState([{ ...blank, key: 0 }])
  const [editing, setEditing] = useState<number>()
  const { rows, total, tooLong } = calculate(periods, lang)
  const empty = rows.every((row) => !row)
  const n = (value: number) =>
    value.toLocaleString(lang, { useGrouping: false })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  function dose(fraction: number) {
    const label = percent.format(fraction)
    if (label === percent.format(1) && Math.abs(fraction - 1) > 1e-12)
      return (fraction < 1 ? "<" : ">") + label
    return label
  }
  function focus(i: number) {
    requestAnimationFrame(() =>
      document.getElementById(id + i + "level")?.focus()
    )
  }
  function update(i: number, field: keyof Period, value: string) {
    setEditing(periods[i]!.key)
    setPeriods(
      periods.map((p, j) =>
        i === j ? { ...p, [field]: value.replace(/\p{Bidi_Control}/gu, "") } : p
      )
    )
  }
  const time = total
    ? n(Math.floor(total.duration / 60)) +
      ":" +
      (total.duration % 60).toLocaleString(lang, { minimumIntegerDigits: 2 })
    : "—"
  const values = [
    [m.dose, total ? dose(total.fraction) : "—"],
    [
      m.average,
      total
        ? total.average.toLocaleString(lang, { maximumFractionDigits: 2 }) +
          " dBA"
        : "—",
    ],
    [m.duration, time],
  ] as const
  const copy = total
    ? [
        m.basis,
        ...values.map(([label, value]) => label + " · " + value),
        m.note,
      ].join("\n")
    : ""
  return (
    <div
      data-tool="noise-exposure-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-40 flex-1 text-sm text-muted-foreground">
            {m.hint}
          </p>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              setPeriods(
                empty
                  ? [
                      { ...blank, level: n(85), hours: n(4), key: 0 },
                      {
                        ...blank,
                        level: n(91),
                        hours: n(1),
                        key: next.current++,
                      },
                    ]
                  : [{ ...blank, key: 0 }]
              )
              focus(0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {periods.map((p, i) => {
          const row = rows[i]
          const label = m.period.replace("{n}", n(i + 1))
          const incomplete =
            row?.error === "levelError"
              ? !p.level.trim() ||
                (!p.hours &&
                  !p.minutes &&
                  /^\p{Nd}{1,2}$/u.test(p.level.trim()))
              : !p.hours.trim() && !p.minutes.trim()
          const error = editing === p.key && incomplete ? undefined : row?.error
          const errorId = id + i + "error"
          return (
            <fieldset
              key={p.key}
              className="grid min-w-0 gap-2 border-t pt-3"
              aria-label={label}
              onBlur={(e) => {
                if (
                  row?.error === "levelError" ||
                  !e.currentTarget.contains(e.relatedTarget)
                )
                  setEditing(undefined)
              }}
            >
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="me-auto font-semibold">{label}</span>
                {row?.fraction !== undefined && (
                  <span className="tabular-nums">
                    {m.partial} <bdi dir="ltr">{dose(row.fraction)}</bdi>
                  </span>
                )}
                {periods.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={m.remove.replace("{n}", n(i + 1))}
                    onClick={() => {
                      setPeriods(periods.filter((item) => item !== p))
                      focus(Math.min(i, periods.length - 2))
                    }}
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] items-end gap-2">
                {(["level", "hours", "minutes"] as const).map((field) => {
                  const level = field === "level"
                  const invalid = error === (level ? "levelError" : "timeError")
                  return (
                    <label
                      key={field}
                      className="grid min-w-0 gap-1.5 text-sm font-medium"
                    >
                      {m[field]}
                      <Input
                        id={id + i + field}
                        dir="ltr"
                        autoComplete="off"
                        inputMode={level ? "decimal" : "numeric"}
                        value={p[field]}
                        placeholder={level ? undefined : n(0)}
                        className="h-11 font-normal tabular-nums md:text-base"
                        onChange={(e) => update(i, field, e.target.value)}
                        aria-invalid={invalid}
                        aria-describedby={invalid ? errorId : undefined}
                      />
                    </label>
                  )
                })}
              </div>
              {row?.error && (
                <p
                  id={errorId}
                  role={error ? "alert" : undefined}
                  className={
                    error ? "text-sm text-destructive" : "invisible text-sm"
                  }
                >
                  {m[row.error]}
                </p>
              )}
            </fieldset>
          )
        })}
        {tooLong && (
          <p role="alert" className="text-sm text-destructive">
            {m.dayError}
          </p>
        )}
        <Button
          className={button}
          variant="outline"
          onClick={() => {
            setPeriods([...periods, { ...blank, key: next.current++ }])
            focus(periods.length)
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </div>
      <div className={panel}>
        <dl aria-live="polite" aria-atomic="true" className="grid gap-3">
          {values.map(([label, value], i) => (
            <div key={label} className="grid gap-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd
                className={
                  i === 0
                    ? "text-3xl font-semibold tabular-nums"
                    : "text-xl font-medium tabular-nums"
                }
              >
                <bdi dir="ltr">{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-2 border-t pt-4 text-sm">
          <p className="font-medium">{m.basis}</p>
          <p className="text-muted-foreground">{m.note}</p>
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
          variant="default"
          className={button}
        />
      </div>
    </div>
  )
}
