import { inches } from "@workspace/quilt-cutting"
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate } from "./cutting"
import type english from "./messages/en.json"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function FlyingGeeseCalculator({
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
  const example = { finished: fmt(3), needed: fmt(17) }
  const [input, setInput] = useState(example)
  const { errors, result } = calculate(input, lang)
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:grid-cols-2 sm:p-5"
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
                setInput({ finished: "", needed: "" })
                document.getElementById(id + "finished")!.focus()
              }}
            >
              {m.reset}
            </Button>
          </div>
        </div>
      </fieldset>
      {result && (
        <Results
          result={result}
          messages={m}
          fmt={fmt}
          rtl={lang === "ar" || lang === "he"}
        />
      )}
    </div>
  )
}

function Results({
  result,
  messages: m,
  fmt,
  rtl,
}: {
  result: NonNullable<ReturnType<typeof calculate>["result"]>
  messages: Messages
  fmt: (n: number) => string
  rtl: boolean
}) {
  const {
    height,
    width,
    trimHeight,
    trimWidth,
    needed,
    batches,
    large,
    small,
  } = result
  const size = (n: number) => inches(n, fmt)
  const finished = size(height) + " × " + size(width)
  const trim = size(trimHeight) + " × " + size(trimWidth)
  const plans = [
    {
      title: m.one,
      center: m.rectangle,
      cut: fmt(needed) + " × (" + trim + ")",
      background: fmt(needed * 2) + " × " + size(trimHeight),
      made: needed,
      guide: m.oneGuide,
    },
    {
      title: m.four,
      center: m.square,
      cut: fmt(batches) + " × " + size(large),
      background: fmt(batches * 4) + " × " + size(small),
      made: batches * 4,
      guide: m.fourGuide,
    },
  ]
  return (
    <>
      <div
        role="status"
        className="flex flex-wrap items-center gap-x-8 gap-y-3"
      >
        <svg
          role="img"
          aria-label={m.diagram}
          className="mx-auto h-24 max-w-full sm:mx-0"
          viewBox={`0 0 ${trimWidth} ${trimHeight}`}
        >
          <rect width={trimWidth} height={trimHeight} fill="#bae6fd" />
          <path
            d={`M0 ${trimHeight} L${trimWidth / 2} 2 L${trimWidth} ${trimHeight}Z`}
            fill="#0369a1"
          />
          <rect
            x="2"
            y="2"
            width={width}
            height={height}
            stroke="#172554"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            strokeDasharray="4 3"
            fill="none"
          />
        </svg>
        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-1 sm:w-auto sm:gap-x-8">
          {[
            [m.size, finished],
            [m.trim, trim],
          ].map(([label, value]) => (
            <div key={label} className="row-span-2 grid grid-rows-subgrid">
              <span className="text-sm text-muted-foreground">{label}</span>
              <strong className="text-lg sm:text-xl">
                <bdi dir="ltr">{value}</bdi>
              </strong>
            </div>
          ))}
        </div>
        <span className="sr-only">
          {plans
            .map(
              ({ title, made }) =>
                `${title}. ${m.made} ${fmt(made)}. ${m.spare} ${fmt(made - needed)}.`
            )
            .join(" ")}
        </span>
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        {plans.map(({ title, center, cut, background, made, guide }) => {
          const rows = [
            [center, cut],
            [m.background, background],
            [m.made, fmt(made)],
            [m.spare, fmt(made - needed)],
          ] as const
          const lines = [
            [m.size, finished],
            [m.needed, fmt(needed)],
            ...rows,
            [m.trim, trim],
          ] as const
          const copy = [
            title,
            ...lines.map(
              ([label, value]) =>
                label + "  " + (rtl ? "\u2066" + value + "\u2069" : value)
            ),
            guide,
          ].join("\n")
          return (
            <section
              key={title}
              className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:row-span-4 md:grid-rows-subgrid"
            >
              <h2 className="font-semibold">{title}</h2>
              <dl className="grid content-start gap-3 text-sm">
                {rows.map(([label, value], i) => (
                  <div
                    key={label}
                    className={
                      "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 " +
                      (i === 2 ? "border-t pt-3" : "")
                    }
                  >
                    <dt className="flex items-baseline gap-2 text-muted-foreground">
                      {i < 2 && (
                        <span
                          className={
                            "size-3 shrink-0 rounded-sm " +
                            (i === 0 ? "bg-sky-700" : "bg-sky-200")
                          }
                        />
                      )}
                      {label}
                    </dt>
                    <dd
                      dir="ltr"
                      className={
                        i < 2 ? "text-lg font-semibold" : "font-medium"
                      }
                    >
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
                ariaLabel={m.copy + " · " + title}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            </section>
          )
        })}
      </div>
    </>
  )
}
