import type Decimal from "decimal.js"
import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, ChevronDown, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  calculate,
  format,
  guide,
  initial,
  papers,
  type Paper,
  type Unit,
  type Values,
} from "./core/spine"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
export default function BookSpineCalculator({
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
  const [values, setValues] = useState(() => initial(lang, true))
  const [unit, setUnit] = useState<Unit>("in")
  const [paper, setPaper] = useState<Paper>("white")
  const { display, errors, spine, result, range } = calculate(
    values,
    paper,
    unit,
    lang
  )
  const empty = Object.values(display).every((s) => !s.trim())
  const measure = (value: Decimal) => format(value, unit, lang)
  const svg = result && guide(result)
  function field(key: keyof Values) {
    const error = errors[key]
    const dimension = key === "width" || key === "height" || key === "bleed"
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {m[key]} {dimension && <bdi dir="ltr">({unit})</bdi>}
        </label>
        <Input
          id={id + key}
          ref={key === "pages" ? first : undefined}
          value={display[key]}
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          autoComplete="off"
          inputMode={key === "pages" ? "numeric" : "decimal"}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) =>
            setValues({ ...values, [key]: { text: e.target.value, unit } })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "err" : undefined}
        />
        {error && (
          <p
            id={id + key + "err"}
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
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={row}>
          <select
            aria-label={m.unit}
            dir="ltr"
            value={unit}
            className={select + " w-24"}
            onChange={(e) => setUnit(e.target.value as Unit)}
          >
            <option>in</option>
            <option>mm</option>
          </select>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setValues(initial(lang, empty))
              if (empty) {
                setUnit("in")
                setPaper("white")
              }
              first.current?.focus()
              if (empty) queueMicrotask(() => first.current?.select())
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 gap-1.5">
          <label className="text-sm font-medium" htmlFor={id}>
            {m.paper}
          </label>
          <div className="relative flex min-h-11 items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
            <span className="min-w-0 flex-1" aria-hidden="true">
              {m[paper]}
            </span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
            <select
              id={id}
              className="absolute inset-0 size-full cursor-pointer opacity-0 dark:scheme-dark"
              value={paper}
              onChange={(e) => setPaper(e.target.value as Paper)}
            >
              {papers.map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {field("pages")}
          {field("bleed")}
          {field("width")}
          {field("height")}
        </div>
        {(paper === "ppi" || paper === "caliper") && (
          <div className="grid">{field(paper)}</div>
        )}
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-semibold">{m.spine}</h2>
          <Button
            disabled={!ready || !svg}
            className={action}
            onClick={() =>
              downloadBlob(
                new Blob([svg!], { type: "image/svg+xml" }),
                "paperback-cover.svg"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {spine && (
            <strong className="text-3xl tracking-tight">
              <bdi dir="ltr">
                {measure(spine)} {unit}
              </bdi>
            </strong>
          )}
          {result ? (
            <dl className="grid gap-2">
              <div className={row}>
                <dt className="text-sm">{m.cover}</dt>
                <dd dir="ltr" className="font-medium">
                  {measure(result.fullWidth)} × {measure(result.fullHeight)}{" "}
                  {unit}
                </dd>
              </div>
              <div className={row}>
                <dt className="text-sm">{m.folds}</dt>
                <dd dir="ltr" className="font-medium">
                  {measure(result.left)} · {measure(result.right)} {unit}
                </dd>
              </div>
            </dl>
          ) : spine && !range ? null : (
            <p className={range ? "text-destructive" : "text-muted-foreground"}>
              {range ? m.range : Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        {svg && (
          <figure className="grid gap-2">
            <div className="grid place-items-center rounded-lg border bg-muted/40 p-3">
              <img
                alt={m.cover}
                src={"data:image/svg+xml," + encodeURIComponent(svg)}
                className="max-h-44 max-w-full bg-white shadow-sm"
              />
            </div>
            <figcaption className="text-sm text-muted-foreground">
              {m.legend}
            </figcaption>
          </figure>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
