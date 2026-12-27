import { summary } from "./summary"
import { useEffect, useId, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  estimate,
  initial,
  kinds,
  type Unit,
  type Kind,
  type Face,
} from "./core/siding"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const columns =
  "grid min-w-0 grid-cols-[1fr_1fr_0.75fr_2.5rem] items-end gap-1.5 sm:gap-3"
const dimensions = ["width", "height", "quantity"] as const
export default function SidingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<Unit>("ft")
  const [plan, setPlan] = useState(() => initial(lang, true))
  const { errors, display, result, excess } = estimate(plan, unit, lang)
  const next = useRef(plan.faces.length)
  const empty =
    !plan.faces.length && !plan.waste.trim() && !plan.pack.text.trim()
  const area = unit + "²"
  function focus(key: string) {
    requestAnimationFrame(() => document.getElementById(id + key)?.focus())
  }
  function add(kind: Kind) {
    const blank = { text: "", unit }
    const face = {
      id: next.current++,
      kind,
      width: blank,
      height: blank,
      quantity: (1).toLocaleString(lang),
    }
    setPlan({ ...plan, faces: [...plan.faces, face] })
    focus(face.id + "width")
  }
  function update(face: Face, key: (typeof dimensions)[number], text: string) {
    const value = key === "quantity" ? text : { text, unit }
    setPlan({
      ...plan,
      faces: plan.faces.map((f) => (f === face ? { ...f, [key]: value } : f)),
    })
  }
  function input(
    key: string,
    value: string,
    label: string,
    change: (text: string) => void,
    numeric = false
  ) {
    const error = errors[key]
    return (
      <Input
        id={id + key}
        aria-label={label}
        className="h-11 min-w-0 px-1.5 tabular-nums sm:px-2 md:text-base"
        autoComplete="off"
        inputMode={numeric ? "numeric" : "decimal"}
        value={value}
        dir="ltr"
        aria-invalid={!!error}
        aria-describedby={error ? id + key + "err" : undefined}
        onFocus={(e) => e.currentTarget.select()}
        onChange={(e) => change(e.target.value)}
      />
    )
  }
  function issue(key: string) {
    const error = errors[key]
    return (
      error && (
        <p
          key={key}
          id={id + key + "err"}
          role="alert"
          className="text-sm text-destructive"
        >
          {m[error]}
        </p>
      )
    )
  }
  const { rows, copy } = summary(result, area, lang, m)
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[1.25fr_1fr]">
      <fieldset disabled={!ready} className={panel}>
        <div className={row}>
          <select
            dir="ltr"
            className="h-11 w-24 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
            value={unit}
            aria-label={m.unit}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>ft</option>
            <option>m</option>
          </select>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setPlan(initial(lang, empty))
              if (empty) setUnit("ft")
              focus(empty ? "0width" : "wall")
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {kinds.map((kind) => {
          const faces = plan.faces.filter((f) => f.kind === kind)
          return (
            <section key={kind} className="grid min-w-0 gap-2 border-t pt-2">
              <div className="flex min-w-0 items-center justify-between gap-2">
                <h2 className="font-semibold">{m[kind]}</h2>
                <Button
                  id={id + kind}
                  variant="ghost"
                  className={
                    action + " max-sm:w-11 max-sm:border max-sm:border-input"
                  }
                  aria-label={m.add + " · " + m[kind]}
                  onClick={() => add(kind)}
                >
                  <Plus />
                  <span className="max-sm:hidden">{m.add}</span>
                </Button>
              </div>
              {faces.length > 0 && (
                <>
                  {kind === "gable" && (
                    <p className="text-sm text-muted-foreground">{m.rise}</p>
                  )}
                  <div
                    aria-hidden="true"
                    className={columns + " text-sm font-medium"}
                  >
                    {dimensions.map((k) => (
                      <span key={k}>
                        {m[k]}{" "}
                        {k !== "quantity" && <bdi dir="ltr">({unit})</bdi>}
                      </span>
                    ))}
                  </div>
                  {faces.map((face, i) => {
                    const name = m[kind] + " " + (i + 1).toLocaleString(lang)
                    return (
                      <div key={face.id} className="grid min-w-0 gap-1">
                        <div className={columns}>
                          {dimensions.map((k) => (
                            <div className="min-w-0" key={k}>
                              {input(
                                face.id + k,
                                k === "quantity"
                                  ? face.quantity
                                  : display[face.id + k]!,
                                name +
                                  " · " +
                                  m[k] +
                                  (k === "quantity" ? "" : " (" + unit + ")"),
                                (text) => update(face, k, text),
                                k === "quantity"
                              )}
                            </div>
                          ))}
                          <Button
                            variant="ghost"
                            className="h-11 w-10 text-muted-foreground"
                            aria-label={m.remove + " · " + name}
                            onClick={() => {
                              setPlan({
                                ...plan,
                                faces: plan.faces.filter((f) => f !== face),
                              })
                              const neighbor = faces[i + 1] ?? faces[i - 1]
                              focus(neighbor ? neighbor.id + "width" : kind)
                            }}
                          >
                            <Trash2 />
                          </Button>
                        </div>
                        {dimensions.map((k) => issue(face.id + k))}
                      </div>
                    )
                  })}
                </>
              )}
            </section>
          )
        })}
        <div className="grid min-w-0 grid-cols-2 gap-3 border-t pt-4">
          {(["waste", "pack"] as const).map((k) => {
            const label = m[k] + " (" + (k === "pack" ? area : "%") + ")"
            return (
              <div
                key={k}
                className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
              >
                <label
                  className="self-end text-sm font-medium"
                  htmlFor={id + k}
                >
                  {label}
                </label>
                {input(
                  k,
                  k === "waste" ? plan.waste : display.pack!,
                  label,
                  (text) =>
                    setPlan(
                      k === "waste"
                        ? { ...plan, waste: text }
                        : { ...plan, pack: { text, unit } }
                    )
                )}
                {issue(k)}
              </div>
            )
          })}
        </div>
      </fieldset>
      <section className={panel + " md:sticky md:top-20"}>
        <div className={row}>
          <h2 className="font-semibold">{m.order}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready || !rows}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {rows ? (
            <>
              <strong className="text-3xl tracking-tight">
                <bdi dir="ltr">{rows[0]!.value}</bdi>
              </strong>
              <dl className="grid gap-3">
                {rows.slice(1).map(({ key, value }) => (
                  <div
                    className={row + (key === "wall" ? " border-t pt-4" : "")}
                    key={key}
                  >
                    <dt className="text-sm">{m[key]}</dt>
                    <dd className="font-medium" dir="ltr">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p
              className={excess ? "text-destructive" : "text-muted-foreground"}
            >
              {excess
                ? m.excess
                : Object.keys(errors).length
                  ? "—"
                  : !plan.faces.some((f) => f.kind !== "opening")
                    ? m.empty
                    : m.incomplete}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
