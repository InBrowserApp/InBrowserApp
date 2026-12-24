import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example } from "./core/tire"
import { Wheels } from "./wheels"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const sizes = ["original", "replacement"] as const

export default function TireSizeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, set] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const { errors, result } = calculate(input, lang)
  const empty = !input.original && !input.replacement && !input.speed
  function line(label: string, value: string) {
    const rtl = lang === "he" || lang === "ar"
    return label + ": " + (rtl ? "\u2066" + value + "\u2069" : value)
  }
  const lines: string[] = []
  if (result) {
    sizes.forEach((key, i) => {
      lines.push(line(m[key], input[key].trim()))
      for (const row of result.rows)
        lines.push(line(m[row.key], row.values[i]!))
    })
    lines.push(
      line(m.change, result.change),
      line(m.clearance, result.clearance)
    )
    if (result.actual)
      lines.push(
        line(m.speed, input.speed.trim() + " " + input.speedUnit),
        line(m.actual, result.actual)
      )
  }
  const copy = lines.join("\n")
  function units(k: "unit" | "speedUnit") {
    return (
      <select
        disabled={!ready}
        dir="ltr"
        aria-label={k === "unit" ? m.units : m.speedUnit}
        className="h-11 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
        value={input[k]}
        onChange={(e) => set({ ...input, [k]: e.target.value })}
      >
        {(k === "unit" ? ["mm", "in"] : ["km/h", "mph"]).map((unit) => (
          <option key={unit} value={unit}>
            {unit}
          </option>
        ))}
      </select>
    )
  }
  function field(k: "original" | "replacement" | "speed") {
    const speed = k === "speed"
    return (
      <div className="grid min-w-0 content-start gap-1.5" key={k}>
        <label className="text-sm font-medium" htmlFor={id + k}>
          {m[k]}
        </label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + k}
            dir="ltr"
            className="h-11 min-w-0 tabular-nums md:text-base"
            autoComplete="off"
            spellCheck={false}
            inputMode={speed ? "decimal" : "text"}
            placeholder={speed ? undefined : example[k]}
            value={input[k]}
            onChange={(e) =>
              set({
                ...input,
                [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
            aria-invalid={errors[k]}
            aria-describedby={errors[k] ? id + k + "err" : undefined}
          />
          {speed && units("speedUnit")}
        </div>
        {errors[k] && (
          <p
            className="text-sm text-destructive"
            id={id + k + "err"}
            role="alert"
          >
            {speed ? m.invalidSpeed : m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1fr_1.35fr]">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <Button
            className={button}
            variant="outline"
            size="sm"
            disabled={input.original === input.replacement}
            onClick={() =>
              set({
                ...input,
                original: input.replacement,
                replacement: input.original,
              })
            }
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          <Button
            className={button}
            variant="ghost"
            size="sm"
            onClick={() => {
              set(
                empty
                  ? example
                  : { ...input, original: "", replacement: "", speed: "" }
              )
              document.getElementById(id + "original")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {sizes.map(field)}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {field("speed")}
        {result && (
          <dl aria-live="polite" className="grid gap-3 rounded-lg bg-muted p-3">
            {(["change", "clearance", "actual"] as const).map(
              (key) =>
                result[key] && (
                  <div className={bar} key={key}>
                    <dt className="text-sm">{m[key]}</dt>
                    <dd className="font-semibold tabular-nums">
                      <bdi dir="ltr">{result[key]}</bdi>
                    </dd>
                  </div>
                )
            )}
          </dl>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.dimensions}</h2>
          {units("unit")}
        </div>
        {result ? (
          <>
            <div>
              <Wheels wheels={result.wheels} />
              <div className="mx-auto grid max-w-md grid-cols-2 gap-1 text-center text-sm font-medium">
                {sizes.map((k) => (
                  <bdi key={k} dir="ltr">
                    {input[k]}
                  </bdi>
                ))}
              </div>
            </div>
            <table className="w-full table-fixed text-sm tabular-nums">
              <thead>
                <tr>
                  <td className="w-[38%]" />
                  {sizes.map((k) => (
                    <th scope="col" className="pb-2 text-end" key={k}>
                      {m[k]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.rows.map(({ key, values }) => (
                  <tr className="border-t" key={key}>
                    <th scope="row" className="py-2 text-start font-normal">
                      {m[key]}
                    </th>
                    {values.map((v, i) => (
                      <td className="py-2 text-end font-medium" key={i}>
                        <bdi dir="ltr">{v}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready || !result || errors.speed}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className={button + " justify-self-start"}
        />
      </section>
    </div>
  )
}
