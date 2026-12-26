import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  chart,
  convert,
  dimensions,
  ranges,
  sizes,
  type Unit,
} from "./core/ring"
import type english from "./messages/en.json"

export type Messages = typeof english
const scales = ["us", "uk", "eu"] as const
const units = [...scales, ...dimensions]
const select =
  "h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function RingSizeConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [from, setFrom] = useState<Unit>("us")
  // Derive every prefill from the last edit so arrow keys don't compound rounding.
  const [input, setInput] = useState<{ unit: Unit; raw: string }>({
    unit: "us",
    raw: "7",
  })
  const original = convert(input.unit, input.raw, lang)
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 2,
  }).format
  const show = (v: number | string | undefined) =>
    typeof v === "number" ? format(v) : (v ?? "—")
  const measure = from === "diameter" || from === "circumference"
  const value = typeof original === "string" ? undefined : original[from]
  const prefill =
    value === undefined ? "" : measure ? show(value) : String(value)
  const raw = from === input.unit ? input.raw : prefill
  const result = from === input.unit ? original : convert(from, raw, lang)
  const [editing, setEditing] = useState(false)
  const invalid =
    result === "invalid" && !(editing && /^\p{Nd}$/u.test(raw.trim()))
  const ring = typeof result === "string" ? null : result
  const edit = (raw: string) => setInput({ unit: from, raw })
  const summary = ring
    ? units.map((k) => m[k] + " — " + show(ring[k])).join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <fieldset disabled={!ready} className={panel}>
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={id}>{m.from}</Label>
            <select
              id={id}
              className={select}
              value={from}
              onChange={(e) => setFrom(e.target.value as Unit)}
            >
              {units.map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </div>
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={id + "size"}>{measure ? m[from] : m.size}</Label>
            {measure ? (
              <Input
                dir="ltr"
                inputMode="decimal"
                className="h-11 text-base"
                id={id + "size"}
                value={raw}
                onChange={(e) => edit(e.target.value)}
                onFocus={() => setEditing(true)}
                onBlur={() => setEditing(false)}
                aria-invalid={invalid}
                aria-describedby={invalid ? id + "error" : undefined}
              />
            ) : (
              <select
                dir="ltr"
                id={id + "size"}
                className={select}
                value={raw}
                onChange={(e) => edit(e.target.value)}
              >
                {!raw && (
                  <option disabled value="">
                    —
                  </option>
                )}
                {sizes[from].map((value) => (
                  <option value={value} key={value}>
                    {show(value)}
                  </option>
                ))}
              </select>
            )}
            {measure && invalid && (
              <p
                id={id + "error"}
                aria-live="polite"
                className="text-sm text-destructive"
              >
                {m.invalid}{" "}
                <bdi dir="ltr">{ranges[from].map(format).join(" – ")} mm</bdi>
              </p>
            )}
          </div>
          {from === "circumference" ? (
            <p className="border-t pt-4 text-sm">{m.circumferenceHint}</p>
          ) : (
            <figure className="flex flex-wrap items-center gap-4 border-t pt-4">
              <svg
                viewBox="0 0 120 120"
                className="size-24 shrink-0"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="51"
                  stroke="currentColor"
                  strokeWidth="12"
                  opacity=".15"
                  fill="none"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="45"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.5"
                />
                <path
                  d="M15 60h90M23 55l-8 5 8 5m74-10 8 5-8 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <text x="60" y="50" textAnchor="middle" fill="currentColor">
                  Ø
                </text>
              </svg>
              <figcaption className="min-w-32 flex-1 text-sm">
                {m.hint}
                <span className="mt-2 block text-xs text-muted-foreground">
                  {m.diagram}
                </span>
              </figcaption>
            </figure>
          )}
        </fieldset>
        <section className={panel}>
          <h2 className="font-heading text-lg font-semibold">{m.nearest}</h2>
          <div role="status" className="@container">
            {ring ? (
              <dl className="grid min-w-0 gap-2 tabular-nums @sm:grid-cols-3">
                {scales.map((k) => (
                  <div
                    key={k}
                    className="flex min-w-0 items-center justify-between gap-2 rounded-lg bg-muted px-3 py-1 @sm:grid @sm:grid-cols-1 @sm:grid-rows-[1fr_auto] @sm:gap-1 @sm:p-2 @sm:text-center"
                  >
                    <dt className="text-sm text-muted-foreground @sm:text-xs">
                      {m[k]}
                    </dt>
                    <dd dir="ltr" className="shrink-0 text-xl font-semibold">
                      {show(ring[k])}
                    </dd>
                  </div>
                ))}
                {dimensions.map((k) => (
                  <div
                    key={k}
                    className="col-span-full flex flex-wrap justify-between gap-x-3 border-b py-2 text-sm"
                  >
                    <dt>{m[k]}</dt>
                    <dd dir="ltr" className="font-semibold">
                      {format(ring[k])}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{m.notice}</p>
          {summary && (
            <ToolCopyButton
              className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal"
              key={summary}
              value={summary}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </section>
      </div>
      <details className="min-w-0 rounded-xl border">
        <summary className="cursor-pointer p-4 font-medium">{m.chart}</summary>
        <p className="px-4 pb-4 text-sm text-muted-foreground">{m.legend}</p>
        <table
          dir="ltr"
          className="w-full text-center text-sm tabular-nums"
          aria-label={m.chart}
        >
          <thead className="sticky top-0 bg-muted">
            <tr>
              {["US", "UK", "EU", "Ø (mm)", "C (mm)"].map((h) => (
                <th className="py-2" key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.map((row) => (
              <tr
                key={row.us}
                className={
                  from === "us" && row.us === ring?.us
                    ? "bg-primary/10 font-semibold"
                    : "border-t"
                }
              >
                <th scope="row" className="py-2">
                  {show(row.us)}
                </th>
                <td>{show(row.uk)}</td>
                <td>{show(row.eu)}</td>
                <td>{format(row.diameter)}</td>
                <td>{format(row.circumference)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  )
}
