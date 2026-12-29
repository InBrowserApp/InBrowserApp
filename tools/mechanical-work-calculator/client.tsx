import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields, type Units, units, type Values } from "./core/work"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = { force: "100", distance: "5", angle: "60", time: "10" }
const defaults = { force: "N", distance: "m", time: "s", work: "J" }

function Diagram({ angle }: { angle: number }) {
  const radians = (angle * Math.PI) / 180
  const x = 85 * Math.cos(radians),
    y = -85 * Math.sin(radians)
  return (
    <svg
      aria-hidden="true"
      className="max-h-44 w-full rounded-lg bg-muted/50"
      viewBox="-125 -116 250 156"
      direction="ltr"
    >
      <path
        d="M-100 8H105"
        strokeDasharray="4 4"
        className="stroke-muted-foreground"
      />
      <path
        d={`M${x} ${y}V8`}
        strokeDasharray="4 3"
        className="stroke-muted-foreground"
      />
      <path
        d={`M0 8H${x}`}
        strokeWidth="5"
        className="stroke-amber-600 dark:stroke-amber-400"
      />
      <path d="M0 18H97V13L110 20L97 27V22H0Z" className="fill-foreground" />
      <text x="-8" y="25" textAnchor="end" className="fill-foreground">
        d
      </text>
      <g
        transform={`rotate(${-angle})`}
        className="fill-sky-700 dark:fill-sky-400"
      >
        <path d="M0 -2H72V-7L85 0L72 7V2H0Z" />
      </g>
      <circle r="4" className="fill-foreground" />
      <text
        x={x}
        y={y - 10}
        textAnchor="middle"
        className="fill-sky-700 dark:fill-sky-400"
      >
        F
      </text>
    </svg>
  )
}

export default function MechanicalWorkCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState<Values>(example)
  const [selected, setSelected] = useState<Units>(defaults)
  const empty = fields.every((k) => !input[k])
  const { invalid, result } = calculate(input, selected, lang)
  const copy = result
    ? [
        "W = F d cos θ",
        m.work + " " + result.work + " " + selected.work,
        m.component + " " + result.component,
        ...(result.power ? [m.power + " " + result.power] : []),
      ].join("\n")
    : ""
  function unit(k: keyof Units) {
    return (
      <select
        dir="ltr"
        disabled={!ready}
        className="h-11 w-24 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
        aria-label={m.unit.replace("{field}", m[k])}
        value={selected[k]}
        onChange={(e) => setSelected({ ...selected, [k]: e.target.value })}
      >
        {Object.keys(units[k]).map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {fields.map((k) => (
          <div className="grid min-w-0 gap-2" key={k}>
            <Label htmlFor={id + k}>
              {m[k]}{" "}
              <bdi dir="ltr" aria-hidden="true">
                {{ force: "F", distance: "d", angle: "θ", time: "t" }[k]}
              </bdi>
            </Label>
            <div className="flex gap-2">
              <Input
                id={id + k}
                dir="ltr"
                inputMode="decimal"
                aria-invalid={invalid.includes(k)}
                aria-describedby={
                  id +
                  k +
                  "unit" +
                  (invalid.includes(k) ? " " + id + "error" : "")
                }
                className="h-11 min-w-0 tabular-nums md:text-base"
                value={input[k]}
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              <span id={id + k + "unit"} className="sr-only">
                {k === "angle" ? "°" : selected[k]}
              </span>
              {k === "angle" ? (
                <span className="w-24 shrink-0 self-center px-3">°</span>
              ) : (
                unit(k)
              )}
            </div>
          </div>
        ))}
        {!!invalid.length && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setInput(example)
              setSelected(defaults)
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            disabled={empty}
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() =>
              setInput({ force: "", distance: "", angle: "", time: "" })
            }
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.work}</h2>
          <ToolCopyButton
            key={copy}
            disabled={!ready || !result}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <output
            className="text-3xl font-semibold tabular-nums"
            dir="ltr"
            aria-label={m.work}
          >
            {result?.work ?? "—"}
            <span className="sr-only"> {selected.work}</span>
          </output>
          {unit("work")}
        </div>
        <bdi
          dir="ltr"
          className="justify-self-start font-mono text-sm text-muted-foreground"
        >
          W = F d cos θ
        </bdi>
        {result ? (
          <>
            {(["component", "power"] as const).map(
              (k) =>
                result[k] && (
                  <div
                    key={k}
                    className="flex flex-wrap items-center justify-between gap-2 text-sm"
                  >
                    <span className="text-muted-foreground">
                      {k === "component" && result.angle !== null && (
                        <span
                          aria-hidden="true"
                          className="me-2 inline-block h-1 w-4 bg-amber-600 align-middle dark:bg-amber-400"
                        />
                      )}
                      {m[k]}
                    </span>
                    <bdi dir="ltr" className="font-medium tabular-nums">
                      {result[k]}
                    </bdi>
                  </div>
                )
            )}
            {result.angle !== null && <Diagram angle={result.angle} />}
          </>
        ) : (
          !invalid.length && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )
        )}
      </section>
    </div>
  )
}
