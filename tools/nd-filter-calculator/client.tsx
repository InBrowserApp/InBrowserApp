import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { example, blank, calculate, scales, type Scale } from "./core/exposure"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const presets = [
  "1/1000",
  "1/500",
  "1/250",
  "1/125",
  "1/60",
  "1/30",
  "1/15",
  "1/8",
  "1/4",
  "1/2",
  "1",
  "2",
  "4",
  "8",
  "15",
  "30",
]
export default function NDFilterCalculator({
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
  const empty =
    !input.base.trim() &&
    input.filters.length === 1 &&
    !input.filters[0]!.value.trim()
  const rows = ["seconds", "total", "multiplier", "transmission"] as const
  function line(label: string, value: string) {
    return (
      label +
      " · " +
      (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
  }
  const copy = result
    ? [
        line(m.base, input.base),
        ...input.filters.map((f) => line(m[f.scale], f.value)),
        line(m.result, result.duration),
        ...rows.flatMap((k) => (result[k] ? [line(m[k], result[k])] : [])),
      ].join("\n")
    : ""
  function focus(key: string) {
    requestAnimationFrame(() => document.getElementById(id + key)?.focus())
  }
  function field(key: string, value: string, update: (text: string) => void) {
    const error = errors[key]
    return (
      <>
        <Input
          id={id + key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          autoComplete="off"
          dir="ltr"
          inputMode={key === "base" ? "text" : "decimal"}
          list={key === "base" ? id + "speeds" : undefined}
          value={value}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "err" : undefined}
          onChange={(e) =>
            update(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
        />
        {error && (
          <p
            id={id + key + "err"}
            role="alert"
            className="col-span-full text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.setup}</h2>
          <Button
            className={button}
            variant="outline"
            onClick={() => {
              set(empty ? example : blank)
              focus("base")
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 gap-1.5">
          <label htmlFor={id + "base"} className="text-sm font-medium">
            {m.base}
          </label>
          {field("base", input.base, (base) => set({ ...input, base }))}
          <datalist id={id + "speeds"}>
            {presets.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        {input.filters.map((f, i) => {
          const label = m.filter.replace("{n}", String(i + 1))
          const key = String(f.id)
          function update(value: string, scale: Scale = f.scale) {
            set({
              ...input,
              filters: input.filters.map((item) =>
                item === f ? { ...f, scale, value } : item
              ),
            })
          }
          return (
            <div
              className="grid min-w-0 gap-2 border-t pt-3"
              key={f.id}
              role="group"
              aria-label={label}
            >
              <div className={bar}>
                <label className="text-sm font-medium" htmlFor={id + key}>
                  {label}
                </label>
                {input.filters.length > 1 && (
                  <Button
                    className="size-11"
                    variant="ghost"
                    aria-label={m.remove.replace("{n}", String(i + 1))}
                    onClick={() => {
                      set({
                        ...input,
                        filters: input.filters.filter((item) => item !== f),
                      })
                      add.current?.focus()
                    }}
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-2">
                <select
                  aria-label={label + " · " + m.strength}
                  className="h-11 min-w-0 rounded-md border border-input bg-background px-2"
                  value={f.scale}
                  onChange={(e) => {
                    update("", e.target.value as Scale)
                    focus(key)
                  }}
                >
                  {scales.map((k) => (
                    <option key={k} value={k}>
                      {m[k]}
                    </option>
                  ))}
                </select>
                {field(key, f.value, update)}
              </div>
              <div className="flex flex-wrap gap-2" dir="ltr">
                {["8", "64", "1000"].map((v) => (
                  <Button
                    key={v}
                    variant="outline"
                    size="sm"
                    className="min-h-9"
                    onClick={() => update(v, "factor")}
                  >
                    ND{v}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-9"
                  onClick={() => update("10", "stops")}
                >
                  10 EV
                </Button>
              </div>
            </div>
          )
        })}
        <Button
          ref={add}
          className={button + " justify-self-start"}
          variant="outline"
          onClick={() => {
            const key = next.current++
            set({
              ...input,
              filters: [
                ...input.filters,
                { id: key, scale: "stops", value: "" },
              ],
            })
            focus(String(key))
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.result}</h2>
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
            <output
              className="rounded-lg bg-muted p-4 text-center text-3xl font-semibold tabular-nums"
              aria-label={m.result}
            >
              <bdi>{result.duration}</bdi>
            </output>
            <dl className="grid divide-y">
              {rows.map(
                (k) =>
                  result[k] && (
                    <div className={bar + " py-2"} key={k}>
                      <dt className="text-sm">{m[k]}</dt>
                      <dd className="font-medium tabular-nums" dir="ltr">
                        {result[k]}
                      </dd>
                    </div>
                  )
              )}
            </dl>
            {result.bulb && (
              <p className="text-sm text-muted-foreground">{m.bulb}</p>
            )}
          </>
        ) : !Object.keys(errors).length ? (
          <p className="text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
