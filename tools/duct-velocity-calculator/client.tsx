import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  formulas,
  defaults,
  units,
  type Shape,
  type Target,
  type Field,
  type Values,
} from "./core/duct"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank = { flow: "", speed: "", width: "", height: "", diameter: "" }
function example(lang: string, known: Field[]) {
  const data = {
    flow: "900",
    speed: (2.5).toLocaleString(lang),
    width: "400",
    height: "250",
    diameter: "200",
  }
  const values = { ...blank }
  for (const key of known) values[key] = data[key]
  return values
}
const selectClass =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal max-[390px]:text-sm dark:scheme-dark"
export default function DuctCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [shape, setShape] = useState<Shape>("rect")
  const [solve, setSolve] = useState<"speed" | "flow" | "size">("speed")
  const size = shape === "round" ? "diameter" : "height"
  const target: Target = solve === "size" ? size : solve
  const known = fields(shape, target)
  const [input, setInput] = useState<Values>(() => example(lang, known))
  const [selected, setSelected] = useState<Values>(defaults)
  const empty = known.every((k) => !input[k].trim())
  const { invalid, error, results, area } = calculate(
    shape,
    target,
    input,
    selected,
    lang
  )
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const copy = results
    ? [
        m[shape],
        ...known.map(
          (k) => m[k] + " · " + isolate(input[k].trim() + " " + selected[k])
        ),
        isolate(formulas[target]),
        m[target] + " · " + isolate(results.join(" · ")),
        m.area + " · " + isolate(area.join(" · ")),
      ].join("\n")
    : ""

  function unit(k: Field) {
    return (
      <select
        dir="ltr"
        className={selectClass + " w-28 shrink-0"}
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) => setSelected({ ...selected, [k]: e.target.value })}
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <Label htmlFor={id}>{m.solve}</Label>
            <Button
              variant="ghost"
              size="sm"
              className="h-auto min-h-11 max-w-full whitespace-normal"
              onClick={() => {
                if (empty) {
                  setInput(example(lang, known))
                  setSelected(defaults)
                } else {
                  setInput(blank)
                }
                document.getElementById(id + known[0])?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <select
            className={selectClass}
            id={id}
            value={solve}
            onChange={(e) => setSolve(e.target.value as typeof solve)}
          >
            <option value="speed">{m.speed}</option>
            <option value="flow">{m.flow}</option>
            <option value="size">{m[size]}</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "shape"}>{m.shape}</Label>
          <select
            className={selectClass}
            id={id + "shape"}
            value={shape}
            onChange={(e) => setShape(e.target.value as Shape)}
          >
            <option value="rect">{m.rect}</option>
            <option value="round">{m.round}</option>
          </select>
        </div>
        {known.map((k) => (
          <div key={k} className="grid gap-2">
            <Label htmlFor={id + k}>
              {m[k]}{" "}
              <bdi dir="ltr">
                {
                  {
                    flow: "Q",
                    speed: "v",
                    diameter: "d",
                    width: "w",
                    height: "h",
                  }[k]
                }
              </bdi>
            </Label>
            <div className="flex gap-2">
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  id +
                  k +
                  "unit" +
                  (invalid.includes(k) ? " " + id + "error" : "")
                }
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={input[k]}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              <span className="sr-only" id={id + k + "unit"}>
                {selected[k]}
              </span>
              {unit(k)}
            </div>
          </div>
        ))}
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        {target !== "diameter" && (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m[target]}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-11 max-w-full whitespace-normal"
          />
        </div>
        <output className="grid gap-2 tabular-nums">
          <span className="sr-only">{m[target]}</span>
          <bdi className="text-3xl font-semibold" dir="ltr">
            {results?.[0] ?? "—"}
          </bdi>
          {results && (
            <span className="flex flex-wrap gap-x-5 gap-y-1">
              {results.slice(1).map((v) => (
                <bdi dir="ltr" key={v}>
                  {v}
                </bdi>
              ))}
            </span>
          )}
        </output>
        <bdi
          className="justify-self-start font-mono text-sm text-muted-foreground"
          dir="ltr"
        >
          {formulas[target]}
        </bdi>
        {area && (
          <dl className="grid gap-2 border-t pt-4 text-sm">
            <dt className="text-muted-foreground">{m.area}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1 font-medium tabular-nums">
              {area.map((v) => (
                <bdi key={v} dir="ltr">
                  {v}
                </bdi>
              ))}
            </dd>
          </dl>
        )}
        {solve === "size" && (
          <p className="text-sm text-muted-foreground">{m.sizing}</p>
        )}
        {!results && !error && (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
