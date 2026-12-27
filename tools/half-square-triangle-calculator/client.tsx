import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, inches } from "./cutting"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"

function Diagram({
  method,
  guide,
}: {
  method: "two" | "four" | "eight"
  guide: string
}) {
  return (
    <svg
      viewBox="-6 -6 112 112"
      role="img"
      aria-label={guide}
      className="mx-auto h-36 max-w-full"
    >
      <rect width="100" height="100" fill="#d6edfb" stroke="#6691aa" />
      <g fill="none" stroke="#9b3517" strokeWidth="1.7" strokeDasharray="4 2">
        {method === "four" ? (
          <rect x="8" y="8" width="84" height="84" />
        ) : (
          <>
            <path d="M0 11L89 100 M11 0L100 89" />
            {method === "eight" && <path d="M0 89L89 0 M11 100L100 11" />}
          </>
        )}
      </g>
      <g fill="none" stroke="#102f51" strokeWidth="1.6">
        <path d="M0 0L100 100" />
        {method !== "two" && <path d="M100 0L0 100" />}
        {method === "eight" && <path d="M50 0V100 M0 50H100" />}
      </g>
    </svg>
  )
}

export default function HalfSquareTriangleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const size = (n: number) => inches(n, fmt)
  const example = { finished: fmt(3), needed: fmt(17), extra: false }
  const [input, setInput] = useState(example)
  const { errors, result } = calculate(input, lang)
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3"
      >
        {(["finished", "needed"] as const).map((key) => {
          const error = errors[key]
          return (
            <div key={key} className="grid min-w-0 content-start gap-2">
              <Label htmlFor={id + key}>{m[key]}</Label>
              <Input
                id={id + key}
                name={key}
                dir="ltr"
                className="h-11 tabular-nums md:text-base"
                value={input[key]}
                placeholder={example[key]}
                autoComplete="off"
                inputMode={key === "finished" ? "text" : "numeric"}
                onChange={(e) => setInput({ ...input, [key]: e.target.value })}
                aria-invalid={!!error && error !== "missing"}
                aria-describedby={
                  [
                    error ? id + key + "error" : "",
                    key === "finished" ? id + "hint" : "",
                  ]
                    .join(" ")
                    .trim() || undefined
                }
              />
              {error && (
                <p
                  id={id + key + "error"}
                  role={error === "missing" ? "status" : "alert"}
                  className={
                    error === "missing"
                      ? "text-sm text-muted-foreground"
                      : "text-sm text-destructive"
                  }
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <label className="flex min-h-11 items-center gap-3 text-sm sm:col-span-2 lg:col-span-1">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={input.extra}
            onChange={(e) => setInput({ ...input, extra: e.target.checked })}
          />
          {m.extra}
        </label>
        <div className="col-span-full flex flex-wrap items-center gap-3">
          <p
            id={id + "hint"}
            className="min-w-0 flex-[1_1_20rem] text-sm text-muted-foreground"
          >
            {m.hint}
          </p>
          <div className="flex max-w-full flex-wrap gap-2">
            <Button
              variant="outline"
              className={action}
              onClick={() => setInput(example)}
            >
              {m.example}
            </Button>
            <Button
              variant="ghost"
              className={action}
              onClick={() => {
                setInput({ finished: "", needed: "", extra: false })
                document.getElementById(id + "finished")!.focus()
              }}
            >
              {m.reset}
            </Button>
          </div>
        </div>
      </fieldset>
      {result && (
        <>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p
              role="status"
              className="flex flex-wrap items-center gap-2 text-sm"
            >
              {m.trim}
              <strong className="text-xl tabular-nums">
                <bdi dir="ltr">{size(result.trim)}</bdi>
              </strong>
            </p>
            <p className="min-w-0 flex-[1_1_24rem] text-sm text-muted-foreground">
              {m.legend}
            </p>
          </div>
          <div className="grid min-w-0 gap-3 md:grid-cols-3">
            {result.plans.map(({ method, cut, each, made, spare }) => {
              const guide =
                m[(method + "Guide") as "twoGuide" | "fourGuide" | "eightGuide"]
              const rows = [
                [m.each, fmt(each)],
                [m.made, fmt(made)],
                [m.spare, fmt(spare)],
              ] as const
              const lines = [
                [m.finished, size(result.finished)],
                [m.needed, fmt(result.needed)],
                [m.cut, size(cut)],
                ...rows,
                [m.trim, size(result.trim)],
              ] as const
              const copy = [
                m[method],
                ...lines.map(
                  ([label, value]) =>
                    label +
                    "  " +
                    (lang === "he" || lang === "ar"
                      ? "\u2066" + value + "\u2069"
                      : value)
                ),
                m.legend,
                guide,
              ].join("\n")
              return (
                <section
                  key={method}
                  className="grid min-w-0 grid-rows-[auto_auto_auto_auto_1fr_auto] gap-3 rounded-xl border bg-card p-4 md:row-span-6 md:grid-rows-subgrid"
                >
                  <h2 className="font-semibold">{m[method]}</h2>
                  <Diagram method={method} guide={guide} />
                  <div className="grid content-start gap-1">
                    <span className="text-sm text-muted-foreground">
                      {m.cut}
                    </span>
                    <strong className="text-2xl tabular-nums">
                      <bdi dir="ltr">{size(cut)}</bdi>
                    </strong>
                  </div>
                  <dl className="grid content-start gap-2 border-t pt-3 text-sm">
                    {rows.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd dir="ltr" className="font-medium tabular-nums">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-sm text-muted-foreground">{guide}</p>
                  <ToolCopyButton
                    key={copy}
                    className={action}
                    value={copy}
                    ariaLabel={m.copy + " · " + m[method]}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.failed}
                  />
                </section>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
