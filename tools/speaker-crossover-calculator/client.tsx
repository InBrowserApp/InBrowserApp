import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  calculate,
  example,
  filters,
  type Field,
  type Filter,
} from "./core/crossover"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 min-w-0 max-w-full whitespace-normal"
const coil =
  "M-32 0a8 8 0 0 1 16 0a8 8 0 0 1 16 0a8 8 0 0 1 16 0a8 8 0 0 1 16 0"
const cap = "M-32 0H-5M-5 -15V15M5 -15V15M5 0H32"

function Circuit({ low, second }: { low: boolean; second: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 130"
      className="mx-auto w-full max-w-80"
      direction="ltr"
    >
      <g
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="18" cy="34" r="4" />
        <circle cx="18" cy="114" r="4" />
        <path d="M22 34H52M116 34H252V53M252 95V114H22" />
        <rect x="243" y="53" width="18" height="42" />
        <path d={low ? coil : cap} transform="translate(84 34)" />
        {second && (
          <>
            <path d="M170 34V42M170 106V114" />
            <path
              d={low ? cap : coil}
              transform="translate(170 74) rotate(90)"
            />
            <circle cx="170" cy="34" r="2" fill="currentColor" />
            <circle cx="170" cy="114" r="2" fill="currentColor" />
          </>
        )}
      </g>
      <g fill="currentColor" fontSize="15" fontWeight="600" textAnchor="middle">
        <text x="84" y="68">
          {low ? "L" : "C"}
        </text>
        {second && (
          <text x="203" y="80">
            {low ? "C" : "L"}
          </text>
        )}
        <text x="280" y="80">
          R
        </text>
      </g>
    </svg>
  )
}

const fields = ["frequency", "woofer", "tweeter"] as const
export default function SpeakerCrossoverCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const [filter, setFilter] = useState<Filter>("bw")
  const { result, errors } = calculate(input, filter, lang)
  const second = filter !== "first"
  type Part = keyof NonNullable<typeof result>
  const branches: { title: string; parts: Part[] }[] = [
    { title: m.low, parts: second ? ["seriesL", "shuntC"] : ["seriesL"] },
    { title: m.high, parts: second ? ["seriesC", "shuntL"] : ["seriesC"] },
  ]
  const fmt = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
  function value(key: Part) {
    const n = result?.[key]
    return n === undefined
      ? "—"
      : fmt.format(n) + (key.endsWith("L") ? " mH" : " µF")
  }
  const unit = (k: Field) => (k === "frequency" ? "Hz" : "Ω")
  const copy = result
    ? [
        m[filter],
        ...fields.map(
          (k) =>
            m[k] +
            " · \u2066" +
            input[k].replace(/\p{Bidi_Control}/gu, "").trim() +
            " " +
            unit(k) +
            "\u2069"
        ),
        ...branches.flatMap(({ title, parts }) => [
          title,
          ...parts

            .map((k) => m[k] + " · \u2066" + value(k) + "\u2069"),
        ]),
        m.note,
      ].join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-5 [overflow-wrap:anywhere]"
    >
      <div className="grid gap-2">
        <h2 className="font-medium">{m.filter}</h2>
        <div className="grid gap-1 rounded-xl bg-muted p-1 sm:grid-cols-3">
          {filters.map((k) => (
            <Button
              key={k}
              className={action}
              variant={k === filter ? "default" : "ghost"}
              aria-pressed={k === filter}
              onClick={() => setFilter(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3">
        {fields.map((k) => (
          <div
            key={k}
            className={
              "row-span-3 grid min-w-0 grid-rows-subgrid gap-2 " +
              (k === "frequency" ? "col-span-2 sm:col-span-1" : "")
            }
          >
            <label htmlFor={id + k} className="text-sm font-medium">
              {m[k]} <bdi dir="ltr">({unit(k)})</bdi>
            </label>
            <Input
              dir="ltr"
              autoComplete="off"
              className="h-11 md:text-base"
              inputMode="decimal"
              id={id + k}
              value={input[k]}
              aria-invalid={!!errors[k]}
              aria-describedby={errors[k] ? id + k + "error" : undefined}
              onChange={(e) => setInput({ ...input, [k]: e.target.value })}
            />
            {errors[k] && (
              <p
                role="alert"
                className="text-sm text-destructive"
                id={id + k + "error"}
              >
                {m[errors[k]]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <span>
          {m.slope} ·{" "}
          <strong>
            {(second ? 12 : 6).toLocaleString(lang)} {m.octave}
          </strong>
        </span>
        <span>
          {m.level} ·{" "}
          <strong>
            <bdi dir="ltr">
              ≈ −{(filter === "lr" ? 6 : 3).toLocaleString(lang)} dB
            </bdi>
          </strong>
        </span>
      </div>
      <div aria-live="polite" className="grid min-w-0 gap-4 sm:grid-cols-2">
        {branches.map(({ title, parts }, i) => (
          <section
            key={title}
            className="grid min-w-0 content-start gap-3 rounded-xl border bg-muted/30 p-4"
          >
            <h2 className="font-medium">{title}</h2>
            <Circuit low={i === 0} second={second} />
            <dl className="grid gap-3">
              {parts.map((k) => (
                <div
                  key={k}
                  className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                >
                  <dt className="text-sm">
                    {m[k]} <bdi>({k.slice(-1)})</bdi>
                  </dt>
                  <dd dir="ltr" className="text-xl font-semibold tabular-nums">
                    {value(k)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <ToolCopyButton
          key={copy}
          className={action}
          variant="default"
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <Button
          variant="outline"
          className={action}
          onClick={() => {
            setInput(example)
            setFilter("bw")
          }}
        >
          {m.reset}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        {result ? m.note : m.empty}
      </p>
    </fieldset>
  )
}
