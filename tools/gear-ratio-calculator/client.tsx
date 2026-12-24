import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { example, blank, calculate } from "./core/gears"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const fields =
  "grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"

export default function GearRatioCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId(),
    next = useRef(2),
    add = useRef<HTMLButtonElement>(null)
  const { errors, result } = calculate(input, lang)
  const multi = input.stages.length > 1
  const empty =
    !multi &&
    !input.stages[0]!.driver.trim() &&
    !input.stages[0]!.driven.trim() &&
    !input.speed.trim() &&
    !input.torque.trim()
  function focus(k: string) {
    requestAnimationFrame(() => document.getElementById(id + k)?.focus())
  }
  function field(
    k: string,
    label: string,
    value: string,
    edit: (v: string) => void,
    teeth = false
  ) {
    const error = errors[k]
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label className="self-end text-sm font-medium" htmlFor={id + k}>
          {label}
        </label>
        <Input
          id={id + k}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          autoComplete="off"
          inputMode={teeth ? "numeric" : "decimal"}
          value={value}
          onChange={(e) =>
            edit(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + k + "err" : undefined}
        />
        {error && (
          <p
            id={id + k + "err"}
            className="text-sm text-destructive"
            role="alert"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const stageLabel = (i: number) => m.stage.replace("{n}", String(i + 1))
  const summary: [string, string][] = []
  if (result) {
    summary.push([m.rotation, m[result.direction]])
    if (result.outSpeed) summary.push([m.outSpeed, result.outSpeed])
    if (result.outTorque) summary.push([m.outTorque, result.outTorque])
  }
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2068" + v + "\u2069" : v
  const copy = result
    ? [
        m.ratio +
          " · " +
          isolate(result.ratio) +
          (result.factor ? " ≈ " + isolate(result.factor) : "") +
          " · " +
          m[result.change],
        ...summary.map(([label, value]) => label + " · " + isolate(value)),
        ...(multi
          ? result.rows.map((v, i) => stageLabel(i) + " · " + isolate(v))
          : []),
        ...(result.outTorque ? [m.loss] : []),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.setup}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              set(empty ? example : blank)
              focus("driver1")
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {input.stages.map((s, i) => {
          function edit(k: "driver" | "driven", v: string) {
            set({
              ...input,
              stages: input.stages.map((row) =>
                row === s ? { ...s, [k]: v } : row
              ),
            })
          }
          return (
            <div
              key={s.id}
              role="group"
              aria-label={stageLabel(i)}
              className="grid min-w-0 gap-1"
            >
              {multi && (
                <div className={bar}>
                  <h3 className="text-sm font-semibold">{stageLabel(i)}</h3>
                  <Button
                    variant="ghost"
                    className="size-11"
                    aria-label={m.remove.replace("{n}", String(i + 1))}
                    onClick={() => {
                      set({
                        ...input,
                        stages: input.stages.filter((row) => row !== s),
                      })
                      add.current?.focus()
                    }}
                  >
                    <Trash2 />
                  </Button>
                </div>
              )}
              <div className={fields}>
                {field(
                  "driver" + s.id,
                  m.driver,
                  s.driver,
                  (v) => edit("driver", v),
                  true
                )}
                {field(
                  "driven" + s.id,
                  m.driven,
                  s.driven,
                  (v) => edit("driven", v),
                  true
                )}
              </div>
            </div>
          )
        })}
        <Button
          ref={add}
          variant="outline"
          className={button + " justify-self-start"}
          onClick={() => {
            const key = next.current++
            set({
              ...input,
              stages: [...input.stages, { id: key, driver: "", driven: "" }],
            })
            focus("driver" + key)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        <fieldset className="grid min-w-0 border-t pt-2">
          <legend className="pe-2 text-sm font-medium">{m.optional}</legend>
          <div className={fields}>
            {field("speed", m.speed, input.speed, (v) =>
              set({ ...input, speed: v })
            )}
            {field("torque", m.torque, input.torque, (v) =>
              set({ ...input, torque: v })
            )}
          </div>
        </fieldset>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.ratio}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!result || !ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <div className="grid gap-1 rounded-lg bg-muted p-4 text-center">
              <output
                aria-label={m.ratio}
                dir="ltr"
                className="text-3xl font-semibold tabular-nums"
              >
                {result.ratio}
              </output>
              <p className="text-sm">
                {m[result.change]}
                {result.factor && (
                  <>
                    {" "}
                    · <bdi dir="ltr">≈ {result.factor}</bdi>
                  </>
                )}
              </p>
            </div>
            <dl className="grid divide-y">
              {summary.map(([label, value]) => (
                <div key={label} className={bar + " py-2"}>
                  <dt className="text-sm">{label}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {multi && (
              <div className="grid gap-2 rounded-lg border p-3 text-sm">
                <h3 className="font-medium">{m.breakdown}</h3>
                {result.rows.map((row, i) => (
                  <div key={i} className={bar}>
                    <span>{stageLabel(i)}</span>
                    <bdi dir="ltr" className="font-medium tabular-nums">
                      {row}
                    </bdi>
                  </div>
                ))}
              </div>
            )}
            {result.outTorque && (
              <p className="text-sm text-muted-foreground">{m.loss}</p>
            )}
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
