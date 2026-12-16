import { useId, useRef, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, fields } from "./core/triangle"
import type english from "./messages/en.json"

export type Messages = typeof english
const empty = { a: "", b: "", c: "", alpha: "", beta: "" }
const example = { ...empty, a: "3", b: "4" }
const outputs = [...fields, "area", "perimeter"] as const

export default function RightTriangleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(example)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const blank = fields.every((k) => !input[k].trim())
  const { error, field, result } = calculate(input, lang)
  const options = {
    maximumSignificantDigits: 12,
    useGrouping: false,
  }
  const format = new Intl.NumberFormat(lang, options)
  const scientific = new Intl.NumberFormat(lang, {
    ...options,
    notation: "scientific",
  })
  const rows = outputs.map((k) => {
    const angle = k === "alpha" || k === "beta"
    const n = result?.[k].toSignificantDigits(12)
    const value = n
      ? (angle && n.eq(90) ? "< " : "") +
        (n.e < -6 || n.e >= 15 ? scientific : format).format(n.toNumber()) +
        (angle ? "°" : "")
      : "—"
    return { label: m[k], value }
  })
  const copy = result
    ? rows.map(({ label, value }) => label + ": " + value).join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.known}</span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="min-h-9"
            onClick={() => {
              setInput(blank ? example : empty)
              first.current!.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <svg
          role="img"
          aria-label={m.diagram}
          viewBox="0 0 260 144"
          className="mx-auto w-full max-w-72 text-foreground [direction:ltr]"
        >
          <path
            d="M38 16V118H222Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            className="fill-sky-500/10"
          />
          <path
            d="M38 106H50V118M38 49A33 33 0 0 0 67 32M183 118A39 39 0 0 1 188 99"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <g
            fill="currentColor"
            textAnchor="middle"
            fontSize="17"
            fontStyle="italic"
          >
            <text x="20" y="74">
              a
            </text>
            <text x="130" y="138">
              b
            </text>
            <text x="139" y="57">
              c
            </text>
            <text x="162" y="108">
              α
            </text>
            <text x="62" y="63">
              β
            </text>
          </g>
        </svg>
        <div className="grid grid-cols-2 gap-3">
          {fields.map((k) => {
            return (
              <div
                className={
                  k === "c"
                    ? "col-span-2 grid gap-1.5"
                    : "grid min-w-0 grid-rows-[1fr_auto] gap-1.5"
                }
                key={k}
              >
                <Label htmlFor={id + k}>
                  {m[k]}
                  {(k === "alpha" || k === "beta") && " (°)"}
                </Label>
                <Input
                  id={id + k}
                  ref={k === "a" ? first : undefined}
                  dir="ltr"
                  className="h-11 tabular-nums md:text-base"
                  inputMode="decimal"
                  autoComplete="off"
                  value={input[k]}
                  placeholder="—"
                  aria-invalid={field === k}
                  aria-describedby={error ? id + "error" : id + "hint"}
                  onChange={(e) =>
                    setInput({ ...input, [k]: e.currentTarget.value })
                  }
                />
              </div>
            )
          })}
        </div>
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </fieldset>
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.results}</span>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="min-h-9"
          />
        </div>
        <dl aria-live="polite" className="divide-y">
          {rows.map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-wrap items-baseline justify-between gap-x-2 py-3"
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd dir="ltr" className="font-medium tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.rounding}</p>
      </div>
    </div>
  )
}
