import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Minus } from "@workspace/ui/icons"
import { calculate, example, type Inputs } from "./core/speed"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-sm font-normal dark:scheme-dark"

export default function RpmCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [input, set] = useState(() => example(lang))
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { known, method, gears } = input
  const { rows, circumference, invalid, codeError } = calculate(input, lang)
  const empty = ![input[known], input[method], input.final, ...gears].some(
    Boolean
  )
  const heads = [
    m.gear,
    m.overall,
    ...(known === "speed" ? [m.rpm] : ["km/h", "mph"]),
  ]
  const given =
    input[known].trim() + " " + (known === "rpm" ? "RPM" : input.unit)
  const copy = rows
    ? [
        m[known] + " · " + given,
        ...(method === "tire" ? [m.tire + " · " + input.tire.trim()] : []),
        m.measured + " · " + circumference,
        m.final + " · " + input.final.trim(),
        m.ratios + " · " + gears.map((v) => v.trim()).join(" / "),
        heads.join("\t"),
        ...rows.map((r) => r.join("\t")),
        m.note,
      ].join("\n")
    : ""
  function field(
    k: "speed" | "rpm" | "final" | "tire" | "measured" | number,
    label: string
  ) {
    const key = typeof k === "number" ? "gear" + k : k
    const bad = k === "tire" ? codeError : invalid.includes(key)
    return (
      <Input
        id={id + key}
        aria-label={k === "measured" ? label + " (mm)" : label}
        dir="ltr"
        inputMode={k === "tire" ? "text" : "decimal"}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={bad}
        aria-describedby={
          bad ? id + (k === "tire" ? "code" : "error") : undefined
        }
        value={typeof k === "number" ? gears[k] : input[k]}
        className="h-11 min-w-0 tabular-nums md:text-base"
        onChange={(e) => {
          const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
          if (typeof k === "number")
            set({ ...input, gears: gears.map((g, i) => (i === k ? value : g)) })
          else set({ ...input, [k]: value })
        }}
      />
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-2">
          <div className={bar}>
            <label className="font-medium" htmlFor={id + "known"}>
              {m.known}
            </label>
            <Button
              variant="ghost"
              size="sm"
              className={button}
              onClick={() =>
                set(
                  empty
                    ? example(lang)
                    : {
                        ...input,
                        speed: "",
                        rpm: "",
                        final: "",
                        tire: "",
                        measured: "",
                        gears: [""],
                      }
                )
              }
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            id={id + "known"}
            className={select}
            value={known}
            onChange={(e) =>
              set({ ...input, known: e.target.value as Inputs["known"] })
            }
          >
            <option value="speed">{m.speed}</option>
            <option value="rpm">{m.rpm}</option>
          </select>
          <div className="flex items-center gap-2">
            {field(known, m[known])}
            {known === "speed" ? (
              <select
                dir="ltr"
                className={select + " w-24 shrink-0"}
                aria-label={m.unit}
                value={input.unit}
                onChange={(e) =>
                  set({ ...input, unit: e.target.value as Inputs["unit"] })
                }
              >
                <option>km/h</option>
                <option>mph</option>
              </select>
            ) : (
              <span className="shrink-0">RPM</span>
            )}
          </div>
        </div>
        <div className="grid items-start gap-3 sm:grid-cols-2">
          <div className="grid min-w-0 gap-2">
            <select
              aria-label={m.method}
              value={method}
              className={select}
              onChange={(e) =>
                set({ ...input, method: e.target.value as Inputs["method"] })
              }
            >
              <option value="tire">{m.tire}</option>
              <option value="measured">{m.measured}</option>
            </select>
            <div className="flex items-center gap-2">
              {field(method, m[method])}
              {method === "measured" && <span className="shrink-0">mm</span>}
            </div>
          </div>
          <div className="grid gap-2">
            <label
              htmlFor={id + "final"}
              className="flex min-h-11 items-center text-sm font-medium"
            >
              {m.final}
            </label>
            {field("final", m.final)}
          </div>
        </div>
        {codeError && (
          <p role="alert" id={id + "code"} className="text-sm text-destructive">
            {m.codeError}
          </p>
        )}
        <div className="grid gap-2">
          <h2 className="font-medium">{m.ratios}</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {gears.map((_, i) => {
              const label = m.number.replace(
                "{n}",
                (i + 1).toLocaleString(lang)
              )
              return (
                <label key={i} className="grid content-end gap-1 text-sm">
                  {label}
                  {field(i, label)}
                </label>
              )
            })}
          </div>
          <div className={bar}>
            <Button
              className={button}
              variant="outline"
              size="sm"
              disabled={gears.length >= 12}
              onClick={() => set({ ...input, gears: [...gears, ""] })}
            >
              <Plus />
              {m.add}
            </Button>
            <Button
              className={button}
              variant="ghost"
              size="sm"
              disabled={gears.length === 1}
              onClick={() => set({ ...input, gears: gears.slice(0, -1) })}
            >
              <Minus />
              {m.remove}
            </Button>
          </div>
        </div>
        {!!invalid.length && (
          <p
            id={id + "error"}
            className="text-sm text-destructive"
            role="alert"
          >
            {m.invalid}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.summary}</h2>
          <ToolCopyButton
            key={copy}
            className={button}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {rows ? (
          <div className="grid min-w-0 grid-cols-1 gap-4" role="status">
            <div className={bar + " text-sm"}>
              <bdi dir="ltr" className="text-xl font-semibold">
                {given}
              </bdi>
              <span>
                {m.measured}{" "}
                <bdi className="inline-block" dir="ltr">
                  {circumference}
                </bdi>
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-end text-sm tabular-nums">
                <thead>
                  <tr>
                    {heads.map((h) => (
                      <th
                        key={h}
                        className="border-b px-1 pb-3 text-end text-xs font-medium hyphens-auto text-muted-foreground first:min-w-11 first:text-start sm:text-sm"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row[0]} className="border-b last:border-0">
                      {row.map((v, j) => (
                        <td
                          key={j}
                          className="px-1 py-3 whitespace-nowrap first:text-start last:font-semibold"
                        >
                          <bdi dir="ltr">{v}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
