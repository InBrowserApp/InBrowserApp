import { useId, useState, useRef, useMemo } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { compare, read, example } from "./core/ranks"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = { a: "", b: "" }
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 whitespace-normal"
export default function MannWhitneyUTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState(blank)
  const empty = !input.a.trim() && !input.b.trim()
  const samples = {
    a: useMemo(() => read(input.a, lang), [input.a, lang]),
    b: useMemo(() => read(input.b, lang), [input.b, lang]),
  }
  const a = samples.a.values,
    b = samples.b.values
  const r = a && b ? compare(a, b) : undefined
  const show = new Intl.NumberFormat(lang, { maximumFractionDigits: 8 }).format
  const probability = (x: number) =>
    x < 0.000001
      ? "< " + show(0.000001)
      : x < 1 && x > 0.999999
        ? "> " + show(0.999999)
        : show(x)
  const method = r?.approximate ? m.approx : m.exact
  const rows: [string, string][] =
    r && a && b
      ? [
          [m.counts, show(a.length) + " / " + show(b.length)],
          ["U(A)", show(r.u)],
          ["U(B)", show(r.other)],
          [m.effect, show(r.effect)],
          [m.greater, probability(r.greater)],
          [m.less, probability(r.less)],
        ]
      : []
  const p = r ? probability(r.p) : ""
  function copyLine(label: string, value: string) {
    const rtl = lang === "ar" || lang === "he"
    return label + " — " + (rtl ? "\u2066" + value + "\u2069" : value)
  }
  const copy = r
    ? [
        "Mann–Whitney U",
        method,
        copyLine(m.p, p),
        ...rows.map(([label, value]) => copyLine(label, value)),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.groups}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="grid grid-cols-2 gap-3">
          {(["a", "b"] as const).map((k) => {
            const { error, index } = samples[k]
            return (
              <div
                key={k}
                className="row-span-3 grid min-w-0 grid-rows-subgrid"
              >
                <label
                  htmlFor={id + k}
                  className="self-end text-sm font-medium"
                >
                  {m[k]}
                </label>
                <Textarea
                  id={id + k}
                  dir="ltr"
                  ref={k === "a" ? first : undefined}
                  spellCheck={false}
                  className="field-sizing-fixed h-44 tabular-nums md:text-base"
                  aria-invalid={!!error}
                  aria-describedby={
                    id + "hint" + (error ? " " + id + k + "error" : "")
                  }
                  value={input[k]}
                  onChange={(e) => setInput({ ...input, [k]: e.target.value })}
                />
                {error && (
                  <p
                    className="text-sm text-destructive"
                    role="alert"
                    id={id + k + "error"}
                  >
                    {index ? m.invalid.replace("{n}", show(index)) : m.size}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.p}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div className="grid gap-2" aria-live="polite">
          {r ? (
            <>
              <p className="text-3xl font-semibold tabular-nums">
                <bdi dir="ltr">{p}</bdi>
              </p>
              <p className="text-sm text-muted-foreground">{method}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {samples.a.error || samples.b.error
                ? "—"
                : a && b
                  ? m.equal
                  : m.empty}
            </p>
          )}
        </div>
        {r && (
          <dl className="divide-y">
            {rows.map(([label, v]) => (
              <div
                key={label}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2 first:pt-0 last:pb-0"
              >
                <dt className="text-sm">
                  <bdi>{label}</bdi>
                </dt>
                <dd className="ms-auto font-semibold tabular-nums">
                  <bdi dir="ltr">{v}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {r?.approximate && (
          <p className="text-sm text-muted-foreground">{m.caution}</p>
        )}
      </section>
    </div>
  )
}
