import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  calculate,
  columns,
  example,
  shots,
  type Input as Values,
  type Field,
} from "./shooting"
import type english from "./messages/en.json"

export type Messages = typeof english
const codes = {
  fg: "FG",
  three: "3P",
  ft: "FT",
  two: "2P",
  effective: "eFG%",
  trueShooting: "TS%",
  points: "PTS",
}
const breakdown = ["fg", "two", "three", "ft"] as const
const stats = ["points", "effective", "trueShooting"] as const
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-3 sm:p-5"
const action = "h-auto min-h-10 whitespace-normal"

export default function BasketballShooting({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState<Values>({})
  const { result, invalid, error } = calculate(input, lang)
  const count = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const copy = result
    ? [
        ...stats.map(
          (k) =>
            codes[k] + " " + (k === "points" ? count(result.points) : result[k])
        ),
        ...breakdown.map(
          (k) =>
            `${codes[k]} ${count(result[k].made)}/${count(result[k].attempted)}  ${result[k].percent}`
        ),
      ].join("\n")
    : ""
  function replace(next: Values) {
    setInput(next)
    first.current?.focus()
    requestAnimationFrame(() => first.current?.select())
  }
  return (
    <fieldset
      data-tool="basketball-shooting-percentage-calculator"
      disabled={!ready}
      aria-label={m.box}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className={panel}>
        <div className="grid grid-cols-[1.3fr_1fr_1fr] items-center gap-x-2 gap-y-3 text-sm font-medium">
          <span>{m.box}</span>
          {columns.map((key) => (
            <span
              key={key}
              className="text-center text-xs text-muted-foreground sm:text-sm"
            >
              {m[key]}
            </span>
          ))}
          {shots.map((shot) => (
            <div className="contents" key={shot}>
              <span>
                {m[shot]}{" "}
                <bdi dir="ltr" className="text-muted-foreground">
                  ({codes[shot]})
                </bdi>
              </span>
              {columns.map((key) => {
                const field: Field = `${shot}-${key}`
                const bad = invalid?.some((k) => k === field)
                return (
                  <Input
                    key={field}
                    ref={field === "fg-made" ? first : undefined}
                    name={field}
                    dir="ltr"
                    autoComplete="off"
                    inputMode="numeric"
                    aria-label={m[shot] + " · " + m[key]}
                    aria-invalid={!!bad}
                    aria-describedby={bad ? id : undefined}
                    className="h-11 min-w-0 px-1 text-center tabular-nums md:text-base"
                    value={input[field] ?? ""}
                    onChange={(e) =>
                      setInput({ ...input, [field]: e.target.value })
                    }
                  />
                )
              })}
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => replace(example)}
          >
            {m.example}
          </Button>
          <Button
            className={action}
            variant="ghost"
            disabled={error === "empty"}
            onClick={() => replace({})}
          >
            {m.clear}
          </Button>
        </div>
      </div>
      <div className={panel}>
        <div
          role="status"
          aria-atomic="true"
          className="grid min-w-0 gap-4 tabular-nums"
        >
          {result ? (
            <>
              <dl className="grid gap-3">
                {stats.map((k) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between gap-3"
                  >
                    <dt className="text-sm text-muted-foreground">
                      {m[k]} <bdi dir="ltr">({codes[k]})</bdi>
                    </dt>
                    <dd className="shrink-0 text-xl font-semibold">
                      <bdi dir="ltr">
                        {k === "points" ? count(result.points) : result[k]}
                      </bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              <dl className="grid gap-2 border-t pt-3">
                {breakdown.map((k) => (
                  <div
                    key={k}
                    className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm"
                  >
                    <dt>
                      {m[k]}{" "}
                      <bdi dir="ltr" className="text-muted-foreground">
                        ({codes[k]}%)
                      </bdi>
                    </dt>
                    <dd className="ms-auto flex flex-wrap items-baseline justify-end gap-x-2">
                      <bdi className="text-muted-foreground" dir="ltr">
                        {count(result[k].made)}/{count(result[k].attempted)}
                      </bdi>
                      <bdi
                        dir="ltr"
                        className="min-w-16 text-right font-semibold"
                      >
                        {result[k].percent}
                      </bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {breakdown.some((k) => !result[k].attempted) && (
                <p className="text-sm text-muted-foreground">{m.undefined}</p>
              )}
            </>
          ) : (
            <p
              id={id}
              className={
                error === "empty" ? "text-muted-foreground" : "text-destructive"
              }
            >
              {m[error]}
            </p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </fieldset>
  )
}
