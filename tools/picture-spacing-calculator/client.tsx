/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import type Decimal from "decimal.js"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { calculate, example, type Field } from "./layout"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const button = "min-h-10 h-auto whitespace-normal max-w-full"
export default function PictureSpacingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, set] = useState(example)
  const { errors, single, short, result } = calculate(input, lang)
  function field(key: Field, hint: string) {
    const error = errors[key]
    const props = {
      id: id + key,
      dir: "ltr",
      value: input[key],
      autoComplete: "off",
      "aria-invalid": !!error,
      "aria-describedby": id + key + "hint",
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => set({ ...input, [key]: e.target.value }),
    }
    return (
      <div className="grid min-w-0 gap-1.5">
        <label htmlFor={props.id} className="text-sm font-medium">
          {m[key]}
        </label>
        {key === "widths" ? (
          <Textarea
            {...props}
            className="max-h-40 font-mono md:text-base"
            placeholder="40 60 40"
          />
        ) : (
          <Input
            {...props}
            inputMode="decimal"
            className="h-11 md:text-base"
            placeholder={key === "gap" ? m.auto : undefined}
          />
        )}
        <p
          id={props["aria-describedby"]}
          role={error ? "alert" : undefined}
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {error ? m[error] : hint}
        </p>
      </div>
    )
  }
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 3,
  }).format
  const format = (n: Decimal) =>
    n.gt(0) && n.lt("0.001")
      ? "< " + fmt(0.001)
      : fmt(n.toFixed() as `${number}`)
  const summary: [string, string][] = []
  if (result) {
    if (!single) summary.push([m.gap, format(result.gap)])
    summary.push(
      [m.margin, format(result.margin)],
      [m.group, format(result.group)]
    )
  }
  const headers = [m.frame, m.left, m.center, m.right]
  const rows =
    result?.marks.map(({ left, center, right }, i) => [
      fmt(i + 1),
      format(left),
      format(center),
      format(right),
    ]) ?? []
  const copy = result
    ? [[m.span, format(result.span)], ...summary, [m.origin], headers, ...rows]
        .map((row) => row.join("\t"))
        .join("\n")
    : ""
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <fieldset className={panel} disabled={!ready}>
        {field("span", m.unit)}
        {field("widths", m.order)}
        {!single && field("gap", m.hint)}
        <div className="flex flex-wrap gap-2">
          <Button
            className={button}
            variant="outline"
            onClick={() => set(example)}
          >
            {m.example}
          </Button>
          <Button
            className={button}
            variant="ghost"
            onClick={() => set({ span: "", widths: "", gap: "" })}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " tabular-nums"}>
        <div role="status" className="grid min-w-0 gap-3">
          <h2 className="font-semibold">{m.layout}</h2>
          {result && (
            <span key={copy} className="sr-only">
              {rows.length <= 5
                ? m.center + " · " + rows.map((row) => row[2]).join(" · ")
                : m.origin}
            </span>
          )}
          {result ? (
            <dl className="flex flex-wrap gap-x-6 gap-y-2">
              {summary.map(([name, v]) => (
                <div key={name} className="grow">
                  <dt className="text-sm text-muted-foreground">{name}</dt>
                  <dd className="text-xl font-semibold">
                    <bdi dir="ltr">{v}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : short ? (
            <p className="text-destructive">
              {m.short} · <bdi dir="ltr">{format(short)}</bdi>
              <br />
              {m.reduce}
            </p>
          ) : (
            <p className="text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {result && (
          <>
            <div
              aria-hidden="true"
              className="relative h-24 overflow-hidden rounded-md border-x border-foreground/40 bg-muted/60"
              dir="ltr"
            >
              {result.marks.map(({ left, width }, i) => {
                const w = width.div(result.span).toNumber() * 100
                return (
                  <div
                    key={i}
                    style={{
                      left: left.div(result.span).toNumber() * 100 + "%",
                      width: w + "%",
                    }}
                    className="@container absolute inset-y-4 grid place-items-center overflow-hidden bg-background shadow-sm inset-ring-2 inset-ring-foreground/70"
                  >
                    <div className="absolute inset-1 bg-sky-600/10 dark:bg-sky-400/20" />

                    <span className="relative hidden text-sm font-medium @min-[24px]:block">
                      {fmt(i + 1)}
                    </span>
                    <span className="absolute top-0 h-2 border-l border-foreground" />
                  </div>
                )
              })}
            </div>
            <p className="text-sm text-muted-foreground">{m.origin}</p>
            <div
              className="max-h-80 overflow-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              role="region"
              aria-label={m.layout}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Long measurement tables scroll independently of the page.
              tabIndex={rows.length > 7 ? 0 : undefined}
            >
              <table
                className="w-full border-separate border-spacing-0 text-sm [overflow-wrap:normal]"
                dir="ltr"
              >
                <thead className="sticky top-0 bg-background text-muted-foreground">
                  <tr>
                    {headers.map((h) => (
                      <th
                        scope="col"
                        dir="auto"
                        key={h}
                        className="px-1 pb-2 text-right font-medium first:text-left"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([index, left, center, right]) => (
                    <tr key={index} className="text-right [&>*]:border-t">
                      <th
                        scope="row"
                        className="px-1 py-2 text-left font-normal"
                      >
                        {index}
                      </th>
                      <td className="px-1">{left}</td>
                      <td className="px-1 font-semibold">{center}</td>
                      <td className="px-1">{right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ToolCopyButton
              key={copy}
              className={button + " justify-self-start"}
              variant="default"
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </>
        )}
      </section>
    </div>
  )
}
