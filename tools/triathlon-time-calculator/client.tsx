import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  courses,
  distances,
  sports,
  units,
  type Choices,
  type Course,
  type Field,
  type Rate,
  type Values,
} from "./core/tri"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = (lang: string): Values => ({
  ...distances("standard", lang),
  swimPace: "2:00",
  bikeSpeed: "30",
  runPace: "5:00",
  t1: "3:00",
  t2: "2:00",
})
const blank: Values = {
  swim: "",
  bike: "",
  run: "",
  swimPace: "",
  bikeSpeed: "",
  runPace: "",
  t1: "",
  t2: "",
}
const metric = { swimPace: 0, bikeSpeed: 0, runPace: 0 }
const rateOf = { swim: "swimPace", bike: "bikeSpeed", run: "runPace" } as const
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base md:text-sm dark:scheme-dark"

export default function TriathlonCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [editing, setEditing] = useState<Field>()
  const [course, setCourse] = useState<Course | "custom">("standard")
  const [input, set] = useState(() => example(lang))
  const [choices, choose] = useState<Choices>(metric)
  const empty = Object.values(input).every((v) => !v.trim())
  const { rows, errors } = calculate(input, choices, lang, editing)
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  function unit(key: Rate) {
    return units[key][choices[key]]
  }
  const copy = rows
    ? [
        m.finish + " · " + isolate(rows.at(-1)!.elapsed),
        ...sports.map((s) => {
          const k = rateOf[s]
          return (
            m[s] +
            " · " +
            isolate(input[s].trim() + (s === "swim" ? " m" : " km")) +
            " · " +
            isolate(input[k].trim() + " " + unit(k))
          )
        }),
        [m.stage, m.split, m.elapsed].join("\t"),
        ...rows.map((r) =>
          [m[r.stage], isolate(r.split), isolate(r.elapsed)].join("\t")
        ),
      ].join("\n")
    : ""
  function field(key: Field) {
    const distance = key === "swim" || key === "bike" || key === "run"
    const timed = !distance && key !== "bikeSpeed"
    const rate = key === "swimPace" || key === "bikeSpeed" || key === "runPace"
    const error = errors[key]
    return (
      <div key={key} className="row-span-3 grid min-w-0 grid-rows-subgrid">
        <Label htmlFor={id + key} className="self-end leading-snug">
          {m[key]}
          {distance && (key === "swim" ? " (m)" : " (km)")}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            className="h-11 min-w-0 tabular-nums md:text-base"
            dir="ltr"
            inputMode={timed ? "text" : "decimal"}
            onFocus={() => setEditing(key)}
            onBlur={() => setEditing(undefined)}
            autoComplete="off"
            aria-invalid={!!error}
            aria-describedby={
              [timed && id + "hint", error && id + key + "error"]
                .filter(Boolean)
                .join(" ") || undefined
            }
            placeholder={timed ? "0:00" : undefined}
            value={input[key]}
            onChange={(e) => {
              if (distance) setCourse("custom")
              set({
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }}
          />
          {rate && (
            <select
              className={select + " w-28 shrink-0"}
              dir="ltr"
              aria-label={m.unit.replace("{field}", m[key])}
              value={choices[key]}
              onChange={(e) =>
                choose({ ...choices, [key]: Number(e.target.value) })
              }
            >
              {units[key].map((value, i) => (
                <option key={value} value={i}>
                  {value}
                </option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.course}</Label>
            <Button
              size="sm"
              variant="ghost"
              className={action}
              type="button"
              onClick={() => {
                set(empty ? example(lang) : blank)
                setCourse(empty ? "standard" : "custom")
                if (empty) choose(metric)
                document.getElementById(id + "swim")?.focus()
              }}
            >
              {empty ? (
                <BookOpen aria-hidden="true" />
              ) : (
                <Eraser aria-hidden="true" />
              )}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            value={course}
            id={id}
            className={select}
            onChange={(e) => {
              const next = e.target.value as typeof course
              setCourse(next)
              if (next !== "custom") set({ ...input, ...distances(next, lang) })
            }}
          >
            {(Object.keys(courses) as Course[]).map((c) => (
              <option key={c} value={c}>
                {m[c]}
              </option>
            ))}
            <option value="custom">{m.custom}</option>
          </select>
        </div>
        <div className="grid min-w-0 grid-cols-3 gap-2">
          {sports.map(field)}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="grid min-w-0 gap-2">
          {sports.map((s) => field(rateOf[s]))}
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-2">
          {field("t1")}
          {field("t2")}
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <div role="status" className="grid gap-1">
          <h2 className="font-medium">{m.finish}</h2>
          {rows ? (
            <bdi
              dir="ltr"
              className="justify-self-start text-3xl font-semibold"
            >
              {rows.at(-1)!.elapsed}
            </bdi>
          ) : (
            !Object.keys(errors).length && (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )
          )}
        </div>
        {rows && (
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="text-muted-foreground">
                <th scope="col" className="w-2/5 pb-2 text-start font-medium">
                  {m.stage}
                </th>
                <th scope="col" className="ps-1 pb-2 text-end font-medium">
                  {m.split}
                </th>
                <th scope="col" className="ps-1 pb-2 text-end font-medium">
                  {m.elapsed}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.stage} className="border-t">
                  <th scope="row" className="py-3 text-start font-medium">
                    {m[r.stage]}
                  </th>
                  <td className="py-3 ps-1 text-end whitespace-nowrap">
                    <bdi dir="ltr">{r.split}</bdi>
                  </td>
                  <td className="py-3 ps-1 text-end font-medium whitespace-nowrap">
                    <bdi dir="ltr">{r.elapsed}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <ToolCopyButton
          className={action + " justify-self-start"}
          value={copy}
          key={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
