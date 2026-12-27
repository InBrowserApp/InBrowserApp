import { flushSync } from "react-dom"
import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  codes,
  example,
  fields,
  rates,
  type Field,
} from "./core/pitching"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function BaseballPitchingStatsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(blank)
  const [basis, setBasis] = useState(9)
  const empty = fields.every((k) => !input[k])
  const { result, invalid, outs, zeroWalks } = calculate(input, basis, lang)
  const lines = result
    ? rates
        .filter((k) => result[k] !== undefined)
        .map((k) => codes[k] + " " + result[k])
    : []
  const copy = lines.length
    ? [
        fields
          .filter((k) => input[k].trim())
          .map((k) => codes[k] + " " + input[k].trim())
          .join(" · "),
        ...(result?.era ? [m.basis + " " + basis] : []),
        lines.join(" · "),
      ].join("\n")
    : ""
  function field(k: Field) {
    const bad = invalid.includes(k)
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
          ref={k === "ip" ? first : undefined}
          dir="ltr"
          inputMode={k === "ip" ? "decimal" : "numeric"}
          autoComplete="off"
          className="h-11 min-w-0 text-base font-normal tabular-nums"
          value={input[k]}
          placeholder={k === "ip" ? "5.2" : undefined}
          aria-invalid={bad}
          aria-describedby={id + (k === "ip" ? "ip" : "counts")}
          onChange={(e) => setInput({ ...input, [k]: e.target.value })}
        />
      </label>
    )
  }
  return (
    <div
      data-tool="baseball-pitching-stats-calculator"
      className="grid min-w-0 items-start gap-4 wrap-anywhere md:grid-cols-2"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.line}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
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
          {field("ip")}
          <label className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5 text-sm font-medium">
            {m.basis}
            <select
              className="h-11 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
              value={basis}
              onChange={(e) => setBasis(Number(e.target.value))}
            >
              {[9, 7, 6].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <div
            className="col-span-2 text-sm text-muted-foreground"
            id={id + "ip"}
          >
            {invalid.includes("ip") ? (
              <p role="alert" className="text-destructive">
                {m.badIP}
              </p>
            ) : outs === "0" ? (
              <p role="alert">{m.noOuts}</p>
            ) : (
              m.notation
            )}
          </div>
          {fields.slice(1).map(field)}
        </div>
        <div id={id + "counts"} className="text-sm text-muted-foreground">
          {invalid.some((k) => k !== "ip") ? (
            <p role="alert" className="text-destructive">
              {m.badCount}
            </p>
          ) : (
            m.hint
          )}
        </div>
      </div>
      <div className={panel}>
        <h2 className="font-medium">{m.rates}</h2>
        <div role="status" aria-atomic="true" className="grid gap-4">
          {outs ? (
            <p className="text-sm">
              {m.outs} · <strong>{outs}</strong>
            </p>
          ) : !invalid.length ? (
            <p className="text-sm text-muted-foreground">{m.missing}</p>
          ) : null}
          <dl className="grid grid-cols-2 gap-4">
            {rates.map((k) => (
              <div
                key={k}
                className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1 border-t pt-3"
              >
                <dt className="row-span-2 grid grid-rows-subgrid gap-1">
                  <bdi dir="ltr" className="justify-self-start font-medium">
                    {codes[k]}
                  </bdi>
                  <span className="text-sm text-muted-foreground">{m[k]}</span>
                </dt>
                <dd className="text-xl font-semibold tabular-nums sm:text-2xl">
                  <bdi dir="ltr">{result?.[k] ?? "—"}</bdi>
                </dd>
              </div>
            ))}
          </dl>
          {zeroWalks && (
            <p className="text-sm text-muted-foreground">{m.zeroWalks}</p>
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className={button}
          variant="default"
        />
      </div>
    </div>
  )
}
