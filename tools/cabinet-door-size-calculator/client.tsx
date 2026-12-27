import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  dimensions,
  example,
  type Field,
  type Unit,
} from "./core/size"
import type english from "./messages/en.json"
export type Messages = typeof english

const card = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"

function Choice({
  label,
  options,
  second,
  onChange,
}: {
  label: string
  options: [string, string]
  second: boolean
  onChange: (value: boolean) => void
}) {
  const name = useId()
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-sm font-medium">{label}</legend>
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
        {options.map((text, i) => (
          <label
            key={i}
            className="flex min-h-10 cursor-pointer items-center justify-center rounded-lg px-2 py-1 text-center text-sm font-medium text-muted-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring"
          >
            <input
              className="sr-only"
              type="radio"
              name={name}
              checked={second === (i === 1)}
              onChange={() => onChange(i === 1)}
            />
            {text}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Drawing({ pair, inset }: { pair: boolean; inset: boolean }) {
  const margin = inset ? 32 : 12
  const w = pair ? 145 - margin : 300 - 2 * margin
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 194"
      className="mx-auto w-full max-w-72 text-sky-800 dark:text-sky-300"
    >
      <rect
        x="1"
        y="1"
        width="298"
        height="192"
        rx="5"
        className="fill-muted stroke-border"
      />
      <rect
        x="22"
        y="22"
        width="256"
        height="150"
        className="fill-background"
      />
      {(pair ? [margin, 155] : [margin]).map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y={margin}
            width={w}
            height={194 - margin * 2}
            rx="2"
            fill="currentColor"
            fillOpacity=".17"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x={x + 14}
            y={margin + 14}
            width={w - 28}
            height={166 - margin * 2}
            rx="1"
            fill="none"
            stroke="currentColor"
            opacity=".55"
          />
          <circle
            cx={i ? x + 7 : x + w - 7}
            cy="97"
            r="3"
            fill="currentColor"
          />
        </g>
      ))}
      <rect
        x="22"
        y="22"
        width="256"
        height="150"
        strokeWidth="1.5"
        strokeDasharray="5 4"
        className="fill-none stroke-foreground"
      />
    </svg>
  )
}

export default function CabinetDoorSizeCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [unit, setUnit] = useState<Unit>(lang === "en" ? "inch" : "mm")
  const [inputs, setInputs] = useState(example)
  const [pair, setPair] = useState(true)
  const [inset, setInset] = useState(false)
  const input = inputs[unit]
  const result = calculate(input, pair, inset, lang)
  const values = result.error
    ? null
    : dimensions(result.width, result.height, unit, lang)
  const message = useId()
  function field(k: Field) {
    const bad = result.invalid?.includes(k)
    return (
      <label
        key={k}
        className="grid min-w-0 content-end gap-1.5 text-sm font-medium"
      >
        {m[k]}
        <span className="relative">
          <Input
            className="h-11 pr-12 text-base font-normal tabular-nums"
            dir="ltr"
            value={input[k]}
            aria-label={m[k]}
            aria-invalid={bad}
            aria-describedby={bad ? message : undefined}
            onChange={(e) =>
              setInputs({
                ...inputs,
                [unit]: { ...input, [k]: e.target.value },
              })
            }
          />
          <span
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          >
            {unit === "mm" ? "mm" : "in"}
          </span>
        </span>
      </label>
    )
  }
  const qty = pair ? 2 : 1
  return (
    <div
      data-tool="cabinet-door-size-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere lg:grid-cols-2"
    >
      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h2 className="font-medium">{m.opening}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setInputs({ ...inputs, [unit]: example[unit] })
              setPair(true)
              setInset(false)
            }}
          >
            <RotateCcw />
            {m.example}
          </Button>
        </div>
        <Choice
          label={m.units}
          options={[m.mm, m.inch]}
          second={unit === "inch"}
          onChange={(v) => setUnit(v ? "inch" : "mm")}
        />
        <div className="grid grid-cols-2 gap-3">
          {field("width")}
          {field("height")}
        </div>
        <Choice
          label={m.doors}
          options={[m.single, m.pair]}
          second={pair}
          onChange={setPair}
        />
        <Choice
          label={m.fit}
          options={[m.overlay, m.inset]}
          second={inset}
          onChange={setInset}
        />
        <div className={"grid gap-3 " + (pair ? "grid-cols-2" : "")}>
          {field(inset ? "clearance" : "overlap")}
          {pair && field("gap")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <div className={card}>
        <h2 className="font-medium">{m.result}</h2>
        <div role="status" aria-atomic="true" id={message}>
          {values ? (
            <div className="grid justify-items-start gap-1">
              <span className="text-sm text-muted-foreground">{m.order}</span>
              <bdi
                dir="ltr"
                className="text-2xl font-semibold tabular-nums sm:text-3xl"
              >
                {values.size}
              </bdi>
              <bdi
                dir="ltr"
                className="text-sm text-muted-foreground tabular-nums"
              >
                {values.other}
              </bdi>
              <span className="mt-2 text-sm font-medium">
                {m.quantity} · {qty}
              </span>
            </div>
          ) : (
            <p className="text-sm text-destructive">{m[result.error!]}</p>
          )}
        </div>
        {values && (
          <ToolCopyButton
            key={values.size + qty + inset}
            className={button}
            variant="default"
            value={[
              inset ? m.inset : m.overlay,
              m.quantity + " · " + qty,
              m.order,
              "\u2066" + values.size + "\u2069",
            ].join("\n")}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
        <figure className="grid gap-3 border-t pt-5">
          <Drawing inset={inset} pair={pair} />
          <figcaption className="text-center text-sm text-muted-foreground">
            {m.drawing}
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
