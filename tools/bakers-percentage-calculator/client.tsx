import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, example, type Ingredient } from "./core/baker"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const fields = ["flour", "water", "salt"] as const

export default function BakersPercentageCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(example)
  const [extras, update] = useState<Ingredient[]>([])
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const next = useRef(1)
  const id = useId()
  const { errors, result } = calculate(input, extras, lang)
  const labels = [
    ...fields.map((k) => m[k]),
    ...extras.map((item, i) => item.name.trim() || m.extra + " " + (i + 1)),
  ]
  const summary = result
    ? ([
        [m.hydration, result.hydration],
        [m.total, result.total],
      ] as const)
    : []
  const invalid =
    errors.flour ||
    errors.water ||
    errors.salt ||
    errors.target ||
    errors.extras.includes(true)
  const heading = result?.scaled ? m.scaled : m.weight
  const copy = result
    ? [
        ...summary.map((pair) => pair.join(" · ")),
        [m.extra, "%", heading].join(" · "),
        ...result.rows.flatMap((row, i) =>
          row ? [[labels[i], row.ratio, row.weight].join(" · ")] : []
        ),
        ...(result.scaled ? [m.target + " · " + result.scaled] : []),
      ].join("\n")
    : ""
  function reset(values: typeof example) {
    set(values)
    update([])
  }
  function amount(
    key: string,
    label: string,
    value: string,
    change: (value: string) => void,
    error: boolean,
    optional = false
  ) {
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {label}
        </label>
        <div>
          <div className="relative">
            <Input
              id={id + key}
              disabled={!ready}
              autoComplete="off"
              dir="ltr"
              inputMode="decimal"
              value={value}
              placeholder={optional ? m.optional : undefined}
              onChange={(e) => change(e.target.value)}
              aria-invalid={error}
              aria-describedby={error ? id + key + "err" : undefined}
              className="h-11 min-w-0 pr-7 tabular-nums md:text-base"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-sm text-muted-foreground"
            >
              g
            </span>
          </div>
          {error && (
            <p id={id + key + "err"} className="text-sm text-destructive">
              {key === "flour" || key === "target" ? m.positive : m.invalid}
            </p>
          )}
        </div>
      </div>
    )
  }
  function field(k: keyof typeof example) {
    return amount(
      k,
      m[k],
      input[k],
      (value) => set({ ...input, [k]: value }),
      errors[k],
      k === "target" || k === "salt"
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.ingredients}</h2>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              disabled={!ready}
              className={button}
              onClick={() => reset(example)}
            >
              <BookOpen />
              {m.example}
            </Button>
            <Button
              variant="ghost"
              disabled={!ready}
              className={button}
              onClick={() =>
                reset({ flour: "", water: "", salt: "", target: "" })
              }
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {field("flour")}
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 [&>div]:row-span-2 [&>div]:grid-rows-subgrid">
          {field("water")}
          {field("salt")}
        </div>
        {extras.map((item, i) => {
          const number = i + 1
          function edit(patch: Partial<Ingredient>) {
            update(
              extras.map((row) => (row === item ? { ...row, ...patch } : row))
            )
          }
          return (
            <div
              key={item.id}
              className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-x-2 gap-y-1.5 border-t pt-3 [&>div]:row-span-2 [&>div]:grid-rows-subgrid"
            >
              <label className="row-span-2 grid min-w-0 grid-rows-subgrid text-sm font-medium">
                <span className="self-end">
                  {m.name} {number}
                </span>
                <Input
                  dir="auto"
                  className="h-11 min-w-0 font-normal md:text-base"
                  value={item.name}
                  onChange={(e) => edit({ name: e.target.value })}
                />
              </label>

              {amount(
                "extra" + item.id,
                m.weight + " " + number,
                item.weight,
                (weight) => edit({ weight }),
                errors.extras[i]!
              )}
              <Button
                variant="ghost"
                className="col-start-3 row-start-2 size-11"
                aria-label={m.remove + " " + labels[i + 3]}
                onClick={() => update(extras.filter((row) => row !== item))}
              >
                <Trash2 />
              </Button>
            </div>
          )
        })}
        <Button
          variant="outline"
          disabled={!ready}
          className={button + " justify-self-start"}
          onClick={() =>
            update([...extras, { id: next.current++, name: "", weight: "" }])
          }
        >
          <Plus />
          {m.add}
        </Button>
        <div className="border-t pt-4">{field("target")}</div>
      </section>
      <section className={panel}>
        <h2 className="font-semibold">{m.result}</h2>
        <div aria-live="polite" className="grid min-w-0 grid-cols-1 gap-4">
          {result ? (
            <>
              <dl className="grid grid-cols-2 gap-3 rounded-lg bg-muted p-3">
                {summary.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex min-w-0 flex-col justify-between gap-1"
                  >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-xl font-semibold tabular-nums">
                      <bdi>{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              <table className="w-full table-fixed text-sm tabular-nums">
                <thead>
                  <tr>
                    <th className="w-[38%] pb-2 text-start" scope="col">
                      {m.extra}
                    </th>
                    <th scope="col" className="w-[24%] pb-2 text-end">
                      %
                    </th>
                    <th scope="col" className="pb-2 text-end">
                      {heading}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map(
                    (row, i) =>
                      row && (
                        <tr key={i} className="border-t">
                          <th
                            scope="row"
                            className="py-3 text-start font-normal"
                          >
                            <bdi>{labels[i]}</bdi>
                          </th>
                          <td className="text-end">
                            <bdi>{row.ratio}</bdi>
                          </td>
                          <td className="text-end font-medium">
                            <bdi>{row.weight}</bdi>
                          </td>
                        </tr>
                      )
                  )}
                </tbody>
                {result.scaled && (
                  <tfoot>
                    <tr className="border-t font-semibold">
                      <th colSpan={2} scope="row" className="pt-3 text-start">
                        {m.target}
                      </th>
                      <td className="pt-3 text-end">
                        <bdi>{result.scaled}</bdi>
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </>
          ) : (
            <p className="rounded-lg bg-muted p-4 text-sm">
              {invalid ? "—" : m.empty}
            </p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready || !result}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className={button + " justify-self-start"}
        />
      </section>
    </div>
  )
}
