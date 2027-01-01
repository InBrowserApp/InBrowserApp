import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Inputs } from "./core/setting"
import type english from "./messages/en.json"

export type Messages = typeof english
const initial = { torque: "", length: "", offset: "", angle: "0" }
const example = { torque: "120", length: "400", offset: "100", angle: "0" }
const panel = "grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"

function Diagram({ angle }: { angle: number }) {
  const radians = (angle * Math.PI) / 180
  const x = 212 + 80 * Math.cos(radians),
    y = 104 - 80 * Math.sin(radians)
  return (
    <svg
      viewBox="0 0 320 142"
      aria-hidden="true"
      className="mx-auto w-full max-w-96"
      direction="ltr"
    >
      <g stroke="currentColor" fill="none">
        <path
          d="M132 104a80 80 0 0 1 160 0"
          opacity=".35"
          strokeDasharray="4 4"
          strokeWidth="1.5"
        />
        <path d="M30 104H302" strokeDasharray="4 4" opacity=".5" />
        <path
          d="M30 104H212"
          strokeWidth="10"
          className="text-muted-foreground"
        />
        <rect x="6" y="94" width="78" height="20" rx="7" fill="currentColor" />
        <path d="M30 94V114" className="text-background" strokeWidth="3" />
        <path d="M30 120v12m0-6H90m22 0H212m0-6v12" />
        <circle cx="212" cy="104" r="14" fill="currentColor" />
        <g className="text-blue-600 dark:text-blue-400">
          <path d={`M${x} ${y}V104`} strokeDasharray="4 4" strokeWidth="1.5" />
          <path d={`M212 104L${x} ${y}`} strokeWidth="9" />
          <circle cx={x} cy={y} r="12" strokeWidth="5" className="fill-card" />
          <text
            x={(x + 212) / 2 + (angle < 90 ? -18 : 18) * Math.sin(radians) - 5}
            y={
              (y + 104) / 2 -
              15 * Math.abs(Math.cos(radians)) +
              3 * Math.sin(radians)
            }
            fill="currentColor"
            stroke="none"
            fontWeight="bold"
          >
            A
          </text>
        </g>
        <rect
          x="207"
          y="99"
          width="10"
          height="10"
          stroke="none"
          className="fill-card"
        />
      </g>
      <text
        x="101"
        textAnchor="middle"
        y="132"
        fill="currentColor"
        fontWeight="bold"
      >
        L
      </text>
    </svg>
  )
}

export default function TorqueWrenchExtensionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState<Inputs>(initial)
  const [unit, setUnit] = useState("N·m")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const { errors, result, degrees } = calculate(input, lang)
  const setting = result && result.setting + " " + unit
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const copy = result
    ? [
        m.setting + " — " + isolate(setting!),
        m.factor + " — " + isolate(result.factor),
        m.effective + " — " + isolate(result.effective),
        ...fields.map(
          (key) =>
            m[key] +
            " — " +
            isolate(
              input[key].replace(/\p{Bidi_Control}/gu, "").trim() +
                (key === "torque" ? " " + unit : "")
            )
        ),
        m.limit,
      ].join("\n")
    : ""
  function reset(values: Inputs) {
    setInput(values)
    if (values === example) setUnit("N·m")
    first.current!.focus()
  }
  function field(key: keyof Inputs) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid">
        <label className="self-end text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            ref={key === "torque" ? first : undefined}
            name={key}
            dir="ltr"
            className="h-11 min-w-0 text-base tabular-nums"
            inputMode="decimal"
            autoComplete="off"
            value={input[key]}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
          />
          {key === "angle" && (
            <div className="flex gap-1" dir="ltr">
              {[0, 90, 180].map((angle) => (
                <Button
                  key={angle}
                  variant={degrees === angle ? "default" : "outline"}
                  aria-pressed={degrees === angle}
                  className="h-11 min-w-10 px-2"
                  onClick={() => setInput({ ...input, angle: String(angle) })}
                >
                  {angle}°
                </Button>
              ))}
            </div>
          )}
        </div>
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {field("torque")}
          <div className="row-span-3 grid min-w-0 grid-rows-subgrid">
            <label
              className="self-end text-sm font-medium"
              htmlFor={id + "unit"}
            >
              {m.unit}
            </label>
            <select
              id={id + "unit"}
              dir="ltr"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="h-11 min-w-0 rounded-md border border-input bg-card px-3 text-base shadow-xs focus-visible:outline-ring"
            >
              {["N·m", "lbf·ft", "lbf·in", "kgf·m", "kgf·cm"].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
          {field("length")}
          {field("offset")}
        </div>
        <p className="text-sm text-muted-foreground">{m.measure}</p>
        <div className="grid min-w-0 gap-y-2">{field("angle")}</div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => reset(example)}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className="h-auto min-h-11 max-w-full whitespace-normal"
            onClick={() => reset(initial)}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.setting}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite">
          {result ? (
            <>
              <p
                dir="ltr"
                className="text-2xl font-semibold tabular-nums rtl:text-right"
              >
                {setting}
              </p>
              <dl className="mt-2 divide-y">
                {(["factor", "effective"] as const).map((key) => (
                  <div
                    className="flex flex-wrap items-baseline justify-between gap-2 py-2"
                    key={key}
                  >
                    <dt className="text-sm">{m[key]}</dt>
                    <dd dir="ltr" className="font-semibold tabular-nums">
                      {result[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        {degrees !== undefined && <Diagram angle={degrees} />}
        <p className="text-sm text-muted-foreground">{m.direction}</p>
        <p className="text-sm text-muted-foreground">{m.limit}</p>
      </section>
    </div>
  )
}
