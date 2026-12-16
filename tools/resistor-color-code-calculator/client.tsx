import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  calculate,
  colors,
  initial,
  options,
  type Band,
  type Color,
} from "./core/resistor"
import type english from "./messages/en.json"

export type Messages = typeof english

const positions: Record<number, number[]> = {
  3: [100, 164, 228],
  4: [100, 151, 202, 300],
  5: [100, 145, 190, 235, 300],
  6: [100, 139, 178, 217, 268, 308],
}

function Diagram({ stripes }: { stripes: Color[] }) {
  const id = useId()
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 130"
      className="w-full max-w-xs justify-self-center md:max-w-md"
      direction="ltr"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#000" stopOpacity=".18" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".24" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
      </defs>
      <path
        d="M6 72H394"
        stroke="#969da6"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M6 70H394"
        stroke="#dde1e5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="66"
        y="35"
        width="268"
        height="74"
        rx="24"
        fill={stripes.length >= 5 ? "#95cee1" : "#e9c697"}
      />
      {stripes.map((color, i) => {
        const x = positions[stripes.length]![i]!
        return (
          <g key={x}>
            <text
              x={x}
              y="23"
              textAnchor="middle"
              fontSize="17"
              fill="currentColor"
            >
              {i + 1}
            </text>
            <rect
              x={x - 9}
              y="35"
              width="18"
              height="74"
              fill={colors[color]}
              stroke="#000"
              strokeOpacity=".18"
            />
          </g>
        )
      })}
      <rect
        x="66"
        y="35"
        width="268"
        height="74"
        rx="24"
        fill={`url(#${id})`}
        stroke="#000"
        strokeOpacity=".25"
      />
    </svg>
  )
}

export default function ResistorColorCodeCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [count, setCount] = useState(4)
  const [choice, setChoice] = useState(initial)
  const result = calculate(count, choice, lang)
  const stripes = result.bands.map((band) => choice[band])
  const names = stripes.map((c) => m[c]).join(" · ")
  const summary = result.nominal + " " + result.tolerance
  const rows = (["minimum", "maximum", "coefficient"] as const).filter(
    (k) => result[k]
  )
  const copy = [
    names,
    summary,
    ...rows.map((k) => m[k] + " " + result[k]),
  ].join("\n")
  const format = new Intl.NumberFormat(lang)
  function meaning(band: Band, n: number) {
    const text = format.format(n)
    if (band === "multiplier") return "×" + text
    if (band === "tolerance") return "±" + text + "%"
    if (band === "coefficient") return text + " ppm/K"
    return text
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2 md:grid-rows-[auto_1fr]">
      <fieldset disabled={!ready} className="grid min-w-0 gap-2">
        <legend className="mb-2 font-medium">{m.count}</legend>
        <div
          className="grid grid-cols-4 gap-1 rounded-xl bg-muted p-1"
          dir="ltr"
        >
          {[3, 4, 5, 6].map((n) => (
            <label
              key={n}
              className="grid min-h-10 cursor-pointer place-items-center rounded-lg font-medium text-muted-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring"
            >
              <input
                type="radio"
                className="sr-only"
                name={id}
                checked={count === n}
                onChange={() => setCount(n)}
              />
              {n}
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-3 md:row-start-2"
      >
        {result.bands.map((band, i) => (
          <label key={band} className="grid min-w-0 gap-1 text-sm font-medium">
            <span>
              <span className="me-2 text-muted-foreground">{i + 1}</span>
              {m[band]}
            </span>
            <span className="relative flex min-w-0 items-center">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute start-3 size-5 rounded-full border border-black/25 ring-1 ring-white/30"
                style={{ backgroundColor: colors[choice[band]] }}
              />
              <select
                className="h-11 w-full min-w-0 scroll-mt-64 rounded-lg border border-input bg-background ps-10 pe-2 text-base md:scroll-mt-4"
                value={choice[band]}
                onChange={(e) =>
                  setChoice({ ...choice, [band]: e.currentTarget.value })
                }
              >
                {Object.entries(options[band]).map(([color, value]) => (
                  <option key={color} value={color}>
                    {m[color as Color]} — {"\u2066"}
                    {meaning(band, value)}
                    {"\u2069"}
                  </option>
                ))}
              </select>
            </span>
          </label>
        ))}
      </fieldset>
      <section className="contents md:col-start-2 md:row-span-2 md:row-start-1 md:grid md:min-w-0 md:content-center md:gap-4 md:rounded-xl md:border md:bg-card md:p-5">
        <div className="row-start-2 grid gap-1 rounded-xl border bg-card p-2 md:contents [@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-0 [@media(min-height:640px)]:z-10">
          <Diagram stripes={stripes} />
          <div
            className="grid justify-items-center gap-1 text-center"
            aria-live="polite"
          >
            <h2 className="sr-only text-sm text-muted-foreground md:not-sr-only">
              {m.resistance}
            </h2>
            <p
              className="text-2xl font-semibold tabular-nums sm:text-3xl"
              dir="ltr"
            >
              {summary}
            </p>
            <p className="text-sm text-muted-foreground" dir="ltr">
              {result.formula}
            </p>
          </div>
        </div>
        <dl className="grid divide-y border-y">
          {rows.map((k) => (
            <div
              key={k}
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 text-sm"
            >
              <dt className="text-muted-foreground">{m[k]}</dt>
              <dd dir="ltr" className="font-medium tabular-nums">
                {result[k]}
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
          className="h-auto min-h-10 max-w-full whitespace-normal"
        />
      </section>
    </div>
  )
}
