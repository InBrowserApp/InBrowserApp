import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  degrees,
  fields,
  format,
  measurements,
  type Style,
  type Unit,
} from "./skirt"
import { Pattern } from "./pattern"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const line = "flex flex-wrap items-center justify-between gap-2"

export default function CircleSkirtCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(() => measurements(true))
  const [unit, setUnit] = useState<Unit>("cm")
  const [style, setStyle] = useState<Style>("half")
  const empty = fields.every((k) => !input[k].text.trim())
  const { display, errors, result, seamLimit } = calculate(
    input,
    style,
    unit,
    lang
  )
  const rows = result
    ? (["inner", "outer", "radius", "sweep"] as const).map((k) => ({
        key: k,
        value: format(result[k], lang) + " " + unit,
      }))
    : []
  const note = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy = [
    note(m[style], degrees[style] + "°"),
    ...fields.map((k) => note(m[k], (display[k].trim() || "0") + " " + unit)),
    ...rows.map(({ key, value }) => note(m[key], value)),
    m.edges,
  ].join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={line}>
          <h2 className="font-semibold">{m.measurements}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              className="h-11 rounded-lg border border-input bg-background px-2"
              dir="ltr"
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.currentTarget.value as Unit)}
            >
              <option>cm</option>
              <option>in</option>
            </select>
            <Button
              variant="ghost"
              className={action}
              onClick={() => {
                setInput(measurements(empty))
                if (empty) setStyle("half")
                else first.current?.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
        </div>
        <fieldset className="grid min-w-0 gap-2 min-[370px]:grid-cols-2">
          <legend className="mb-2 text-sm font-medium">{m.style}</legend>
          {(Object.keys(degrees) as Style[]).map((k) => (
            <label
              key={k}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-2 py-1 text-sm has-checked:border-primary has-checked:bg-muted has-focus-visible:ring-2"
            >
              <input
                type="radio"
                name={id}
                checked={style === k}
                onChange={() => setStyle(k)}
                className="shrink-0 accent-primary dark:scheme-dark"
              />
              <span>
                {m[k]} <bdi dir="ltr">{degrees[k]}°</bdi>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => {
            const error = errors[k]
            const optional = k === "seam" || k === "hem"
            return (
              <div
                key={k}
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
              >
                <label
                  htmlFor={id + k}
                  className="self-end text-sm font-medium"
                >
                  {m[k]} <bdi dir="ltr">({unit})</bdi>
                </label>
                <Input
                  id={id + k}
                  ref={k === "waist" ? first : undefined}
                  value={display[k]}
                  required={!optional}
                  placeholder={optional ? "0" : undefined}
                  autoComplete="off"
                  inputMode="decimal"
                  dir="ltr"
                  className="h-11 tabular-nums md:text-base"
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setInput({
                      ...input,
                      [k]: {
                        text: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                        unit,
                      },
                    })
                  }
                  aria-invalid={!!error}
                  aria-describedby={id + (error ? k + "err" : "hint")}
                />
                {error && (
                  <p
                    role="alert"
                    id={id + k + "err"}
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                    {error === "tooLarge" && seamLimit && (
                      <bdi dir="ltr">
                        {" "}
                        (≈ {format(seamLimit, lang)} {unit})
                      </bdi>
                    )}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
      </fieldset>
      {!Object.keys(errors).length && (
        <section className={panel + " bg-muted/30"}>
          <h2 className="font-semibold">{m.pattern}</h2>
          {result ? (
            <>
              <div role="status">
                <dl className="grid min-w-0 grid-cols-2 gap-3">
                  {rows.map(({ key, value }, i) => (
                    <div
                      key={key}
                      className="flex flex-col justify-between gap-1"
                    >
                      <dt className="text-sm text-muted-foreground">
                        {m[key]}
                      </dt>
                      <dd
                        className={
                          i < 2
                            ? "text-2xl font-semibold tabular-nums"
                            : "font-medium tabular-nums"
                        }
                      >
                        <bdi dir="ltr">{value}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <figure className="grid gap-2">
                <Pattern style={style} result={result} />
                <figcaption className="text-sm text-muted-foreground">
                  {m.diagram}
                </figcaption>
              </figure>
              <p className="text-sm">{m.edges}</p>
              <ToolCopyButton
                key={copy}
                value={copy}
                variant="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className={action + " justify-self-start"}
              />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </section>
      )}
    </div>
  )
}
