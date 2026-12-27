import { useEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, calculate, example, fields, type Field } from "./core/batting"
import type english from "./messages/en.json"
export type Messages = typeof english
const codes = {
  ab: "AB",
  h: "H",
  doubles: "2B",
  triples: "3B",
  hr: "HR",
  bb: "BB",
  hbp: "HBP",
  sf: "SF",
  avg: "AVG",
  obp: "OBP",
  slg: "SLG",
  ops: "OPS",
  singles: "1B",
  tb: "TB",
}
const results = ["avg", "obp", "slg", "ops", "singles", "tb"] as const
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function BaseballBattingStatsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const [input, setInput] = useState(blank)
  const empty = fields.every((k) => !input[k])
  const { result, error, invalid } = calculate(input, lang)
  function field(k: Field) {
    const bad = invalid.some((key) => key === k)
    return (
      <label
        key={k}
        className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5 text-sm font-medium"
      >
        <span>
          {m[k]}{" "}
          <bdi dir="ltr" className="text-muted-foreground">
            ({codes[k]})
          </bdi>
        </span>
        <Input
          ref={k === "ab" ? first : undefined}
          dir="ltr"
          inputMode="numeric"
          autoComplete="off"
          className="h-11 min-w-0 font-normal tabular-nums md:text-base"
          placeholder={k === "ab" || k === "h" ? undefined : "0"}
          value={input[k]}
          aria-invalid={bad}
          aria-describedby={bad ? id : k === "h" ? id + "hint" : undefined}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => setInput({ ...input, [k]: e.target.value })}
        />
      </label>
    )
  }
  const line = result && [result.avg, result.obp, result.slg].join("/")
  const copy = result
    ? [
        "AVG/OBP/SLG: " + line,
        "OPS: " + result.ops,
        "1B: " + result.singles,
        "TB: " + result.tb,
        fields
          .map((k) => codes[k] + " " + (input[k].trim() || "0"))
          .join(" · "),
        ...(result.avg === "—" ? [m.undefined] : []),
      ].join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.counts}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              flushSync(() => setInput(empty ? example : blank))
              first.current?.focus()
              first.current?.select()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {field("ab")}
          {field("h")}
          <p
            id={id + "hint"}
            className="col-span-2 text-sm text-muted-foreground"
          >
            {m.hint}
          </p>
          {fields.slice(2).map(field)}
        </div>
        {error && error !== "missing" && (
          <p id={id} role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
      </div>
      <div className={error && error !== "missing" ? undefined : panel}>
        <div aria-live="polite" aria-atomic="true" className="grid gap-4">
          {result ? (
            <>
              <div className="grid gap-1 border-b pb-4">
                <p className="text-sm text-muted-foreground">
                  {m.line} <bdi dir="ltr">AVG/OBP/SLG</bdi>
                </p>
                <p className="text-xl font-semibold tabular-nums sm:text-2xl">
                  <bdi dir="ltr">{line}</bdi>
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-4">
                {results.map((k) => (
                  <div
                    key={k}
                    className="row-span-2 grid grid-rows-subgrid gap-1"
                  >
                    <dt className="text-sm text-muted-foreground">
                      {m[k]} <bdi dir="ltr">({codes[k]})</bdi>
                    </dt>
                    <dd className="text-lg font-semibold tabular-nums">
                      <bdi dir="ltr">{result[k]}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {result.avg === "—" && (
                <p className="text-sm text-muted-foreground">{m.undefined}</p>
              )}
            </>
          ) : (
            error === "missing" && (
              <p className="text-muted-foreground">{m.missing}</p>
            )
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-10"
            variant="default"
          />
        )}
      </div>
    </fieldset>
  )
}
