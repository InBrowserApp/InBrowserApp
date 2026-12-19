import { useState, useId, useRef, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, blank, fields, type Field } from "./core/abt"
import type english from "./messages/en.json"
export type Messages = typeof english

function report(
  r: NonNullable<ReturnType<typeof calculate>["result"]>,
  lang: string,
  m: Messages
) {
  const format = (
    value: number,
    style: "percent" | "decimal" = "decimal",
    signed = false
  ) =>
    new Intl.NumberFormat(lang, {
      style,
      maximumSignificantDigits: style === "percent" ? 9 : 6,
      signDisplay: signed ? "exceptZero" : "auto",
      notation:
        Math.abs(value) > 0 && Math.abs(value) < 0.000001
          ? "scientific"
          : "standard",
    }).format(value)
  const rows: [string, string][] = [
    [m.rateA, format(r.rateA, "percent")],
    [m.rateB, format(r.rateB, "percent")],
    [m.difference, format(r.difference * 100, "decimal", true)],
    [
      m.lift,
      r.lift === null ? m.undefinedLift : format(r.lift, "percent", true),
    ],
  ]
  let verdict = m.sparse
  if (r.test) {
    const { z, p } = r.test
    const boundary = format(0.05)
    let probability = format(p)
    if (p < 0.0001) probability = "< " + format(0.0001)
    else if (p < 0.05 && probability === boundary) probability = "< " + boundary
    rows.push([m.z, format(z)], [m.p, probability])
    verdict = p >= 0.05 ? m.uncertain : z > 0 ? m.higher : m.lower
  }
  const copy = [m.results, ...rows.map((row) => row.join(" — ")), verdict].join(
    "\n"
  )
  return { rows, copy, verdict }
}

export default function AbTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const empty = fields.every((k) => !input[k].trim())
  const { result, error, field } = calculate(input, lang)
  const output = result && report(result, lang, m)
  function control(k: Field) {
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5">
        <Label htmlFor={id + k} className="leading-snug">
          {k === "nA" || k === "nB" ? m.visitors : m.converted}
        </Label>
        <Input
          id={id + k}
          dir="ltr"
          inputMode="numeric"
          autoComplete="off"
          className="h-11 tabular-nums md:text-base"
          ref={k === "nA" ? first : undefined}
          value={input[k]}
          aria-invalid={field === k}
          aria-describedby={field === k ? id + "error" : undefined}
          onChange={(e) =>
            setInput({
              ...input,
              [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.a}</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!ready}
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? (
              <>
                <BookOpen />
                {m.example}
              </>
            ) : (
              <>
                <Eraser />
                {m.clear}
              </>
            )}
          </Button>
        </div>
        <fieldset
          aria-label={m.a}
          disabled={!ready}
          className="grid min-w-0 grid-cols-2 gap-3"
        >
          {control("nA")}
          {control("xA")}
        </fieldset>
        <h2 className="border-t pt-4 font-medium">{m.b}</h2>
        <fieldset
          aria-label={m.b}
          disabled={!ready}
          className="grid min-w-0 grid-cols-2 gap-3"
        >
          {control("nB")}
          {control("xB")}
        </fieldset>
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
      <p className="sr-only" role="status">
        {output?.verdict}
      </p>
      {output && (
        <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.results}</h2>
            <ToolCopyButton
              key={output.copy}
              value={output.copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              disabled={!ready}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          </div>
          <dl className="divide-y text-sm">
            {output.rows.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-2.5"
              >
                <dt>{label}</dt>
                <dd className="ms-auto font-medium tabular-nums">
                  <bdi dir={value === m.undefinedLift ? "auto" : "ltr"}>
                    {value}
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
          <p className="rounded-lg bg-muted p-3 text-sm font-medium">
            {output.verdict}
          </p>
        </section>
      )}
    </div>
  )
}
