import { useId, useState, useRef, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { format, calculate, measurements, fields, type Unit } from "./core/mat"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function MatCalculator({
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
  const [values, setValues] = useState(() => measurements(true, lang))
  const [unit, setUnit] = useState<Unit>("cm")
  const empty = fields.every((k) => !values[k].text.trim())
  const { display, errors, problem, result } = calculate(values, unit, lang)
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.measurements}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              dir="ltr"
              className="h-10 rounded-lg border border-input bg-background px-2"
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.currentTarget.value as Unit)}
            >
              <option>cm</option>
              <option>in</option>
            </select>
            <Button
              size="sm"
              variant="ghost"
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => {
                setValues(measurements(empty, lang))
                first.current?.focus()
                if (empty) queueMicrotask(() => first.current?.select())
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => {
            const error = errors[k]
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
                  ref={k === "boardW" ? first : undefined}
                  value={display[k]}
                  placeholder={
                    k === "overlap" || k === "extra"
                      ? (0).toLocaleString(lang)
                      : undefined
                  }
                  autoComplete="off"
                  inputMode="decimal"
                  dir="ltr"
                  className="h-11 tabular-nums md:text-base"
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) =>
                    setValues({
                      ...values,
                      [k]: { text: e.target.value, unit },
                    })
                  }
                  aria-invalid={!!error}
                  aria-describedby={
                    error
                      ? id + k + "err"
                      : k === "boardW" || k === "boardH" || k === "extra"
                        ? id + "hint"
                        : undefined
                  }
                />
                {error && (
                  <p
                    className="text-sm text-destructive"
                    role="alert"
                    id={id + k + "err"}
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className={panel} aria-live="polite">
        <h2 className="font-semibold">{m.layout}</h2>
        {result ? (
          <>
            <div>
              <p className="text-sm text-muted-foreground">{m.opening}</p>
              <bdi dir="ltr" className="text-2xl font-semibold tabular-nums">
                {format(result.width, lang)} × {format(result.height, lang)}{" "}
                {unit}
              </bdi>
            </div>
            <svg
              className="h-40 w-full"
              aria-hidden="true"
              viewBox={`0 0 ${result.boardW} ${result.boardH}`}
            >
              <rect
                width={result.boardW.toNumber()}
                height={result.boardH.toNumber()}
                className="fill-muted stroke-muted-foreground"
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x={result.sides.toNumber()}
                y={result.top.toNumber()}
                width={result.width.toNumber()}
                height={result.height.toNumber()}
                className="fill-primary/15 stroke-primary"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <dl className="grid gap-2">
              {(["sides", "top", "bottom"] as const).map((k) => (
                <div key={k} className={bar + " border-t pt-2"}>
                  <dt className="text-sm">{m[k]}</dt>
                  <dd className="font-semibold tabular-nums">
                    <bdi dir="ltr">
                      {format(result[k], lang)} {unit}
                    </bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className={problem ? "text-destructive" : "text-muted-foreground"}>
            {problem
              ? m[problem]
              : Object.keys(errors).length
                ? "—"
                : m.missing}
          </p>
        )}
      </section>
    </div>
  )
}
