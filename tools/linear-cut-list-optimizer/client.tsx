import { useCallback, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { blank, example, planCuts } from "./core/plan"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "min-h-10 h-auto max-w-full whitespace-normal"
export default function LinearCutListOptimizer({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [draft, setDraft] = useState(blank)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (node)
      setDraft({
        stock: node.querySelector<HTMLInputElement>("[name=stock]")!.value,
        kerf: node.querySelector<HTMLInputElement>("[name=kerf]")!.value,
        parts: node.querySelector("textarea")!.value,
      })
  }, [])
  const { plan, error, row } = planCuts(draft, lang)
  const invalid =
    error === "invalidStock"
      ? "stock"
      : error === "invalidKerf"
        ? "kerf"
        : error && error !== "empty"
          ? "parts"
          : undefined
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 3,
  }).format
  const show = (n: number) => format(n / 1000)
  const summary: [string, string][] = plan
    ? [
        [m.needed, format(plan.needed)],
        [m.pieces, format(plan.pieces)],
        [m.loss, show(plan.loss)],
        [m.remaining, show(plan.remaining)],
      ]
    : []
  const patterns = plan?.patterns.map((p) => {
    const counts = new Map<number, number>()
    let offset = 0
    const segments = p.cuts.map((length) => {
      counts.set(length, (counts.get(length) ?? 0) + 1)
      const x = offset
      offset += length + plan.kerf
      return { x, length }
    })
    const sequence = Array.from(counts, ([length, n]) =>
      n === 1 ? show(length) : show(length) + " × " + format(n)
    ).join(" + ")
    return { ...p, segments, sequence }
  })
  const line = (label: string, value: string) =>
    label +
    ": " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy =
    plan && patterns
      ? [
          line(m.stock, show(plan.stock)),
          line(m.kerf, show(plan.kerf)),
          ...summary.map(([k, v]) => line(k, v)),
          ...patterns.flatMap((p) => [
            "",
            line(m.repeat, format(p.repeat)),
            line(m.pattern, p.sequence),
            line(m.offcut, show(p.remaining)),
          ]),
        ].join("\n")
      : ""
  function props(key: keyof typeof draft) {
    return {
      id: id + key,
      name: key,
      dir: "ltr",
      value: draft[key],
      autoComplete: "off",
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => setDraft({ ...draft, [key]: e.target.value }),
      "aria-invalid": invalid === key,
      "aria-describedby":
        id +
        (key === "parts" ? "syntax" : "hint") +
        (invalid === key ? " " + id + "status" : ""),
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div
        ref={hydrate}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-3">
          {(["stock", "kerf"] as const).map((k) => (
            <div key={k} className="grid min-w-0 content-end gap-2">
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>
              <Input
                {...props(k)}
                inputMode="decimal"
                placeholder={k === "kerf" ? "0" : "2400"}
                className="h-11 md:text-base"
              />
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <Label htmlFor={id + "parts"}>{m.parts}</Label>
        <Textarea
          {...props("parts")}
          placeholder={example.parts}
          spellCheck={false}
          className="max-h-80 min-h-36 font-mono [tab-size:12] md:text-base"
        />
        <p className="text-sm text-muted-foreground" id={id + "syntax"}>
          {m.syntax}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setDraft(example)}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={!Object.values(draft).some(Boolean)}
            onClick={() => setDraft(blank)}
          >
            {m.clear}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.needed}</span>
          {plan && (
            <ToolCopyButton
              key={copy}
              value={copy}
              className={action}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div
          id={id + "status"}
          role="status"
          className="grid gap-3 tabular-nums"
        >
          {plan ? (
            <>
              <strong className="text-4xl">{format(plan.needed)}</strong>
              <dl className="grid gap-1.5 text-sm">
                {summary.slice(1).map(([k, v]) => (
                  <div
                    className="flex flex-wrap justify-between gap-x-2"
                    key={k}
                  >
                    <dt>{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p
              className={
                invalid
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {m[error].replace("{n}", format(row ?? 0))}
            </p>
          )}
        </div>
        {plan && patterns && (
          <>
            <p className="text-sm text-muted-foreground">{m.note}</p>
            {patterns.map((p, i) => (
              <div className="grid min-w-0 gap-2 border-t pt-3 text-sm" key={i}>
                <div className="flex flex-wrap justify-between gap-x-2 font-medium">
                  <span>
                    {m.pattern} {format(i + 1)}
                  </span>
                  <span>
                    {m.repeat} · {format(p.repeat)}
                  </span>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${plan.stock} 1`}
                  preserveAspectRatio="none"
                  className="h-7 w-full rounded border bg-amber-400"
                >
                  {p.segments.map(({ x, length }, j) => (
                    <rect
                      key={x}
                      x={x}
                      width={length}
                      height="1"
                      className={j % 2 ? "fill-sky-600" : "fill-sky-400"}
                    />
                  ))}
                  <rect
                    x={plan.stock - p.remaining}
                    width={p.remaining}
                    height="1"
                    className="fill-muted"
                  />
                </svg>
                <bdi dir="ltr" className="font-mono">
                  {p.sequence}
                </bdi>
                <span className="text-muted-foreground">
                  {m.offcut} · {show(p.remaining)}
                </span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
