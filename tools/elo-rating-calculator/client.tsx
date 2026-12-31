import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight } from "@workspace/ui/icons"
import { calculate, example, players, fields, outcomes } from "./core/elo"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "min-h-11 h-auto max-w-full whitespace-normal"

export default function EloRatingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const id = useId()
  const { errors, result } = calculate(input, lang)
  const copy = result
    ? [
        ...players.map((p) =>
          [
            m[p],
            m.rating +
              " " +
              input[p].rating.replace(/\p{Bidi_Control}/gu, "").trim(),
            m.k + " " + input[p].k.replace(/\p{Bidi_Control}/gu, "").trim(),
            m.expected + " " + result.expected[p],
          ].join(" · ")
        ),
        ...outcomes.map((o) =>
          [
            m[o],
            ...players.map(
              (p) =>
                m[p] +
                " \u2066" +
                result[o][p].rating +
                " (" +
                result[o][p].change +
                ")\u2069"
            ),
          ].join(" · ")
        ),
        m.note,
      ].join("\n")
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[2fr_3fr]"
    >
      <div className={panel}>
        {players.map((p) => (
          <div key={p} className="grid min-w-0 gap-3">
            <h2 className="font-medium">{m[p]}</h2>
            <div className="grid grid-cols-[3fr_2fr] gap-x-3 gap-y-2">
              {fields.map((k) => {
                const name = id + p + k
                const error = errors[p][k]
                return (
                  <div
                    className="row-span-3 grid min-w-0 grid-rows-subgrid gap-2"
                    key={k}
                  >
                    <label className="text-sm font-medium" htmlFor={name}>
                      <span className="sr-only">{m[p]} </span>
                      {m[k]}
                    </label>
                    <Input
                      id={name}
                      dir="ltr"
                      inputMode="numeric"
                      className="h-11 md:text-base"
                      autoComplete="off"
                      value={input[p][k]}
                      aria-invalid={!!error}
                      aria-describedby={error ? name + "error" : undefined}
                      onChange={(e) =>
                        setInput({
                          ...input,
                          [p]: { ...input[p], [k]: e.target.value },
                        })
                      }
                    />
                    {error && (
                      <p
                        role="alert"
                        id={name + "error"}
                        className="text-sm text-destructive"
                      >
                        {k === "rating" ? m.ratingError : m.kError}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => setInput({ a: input.b, b: input.a })}
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          <Button
            className={action}
            variant="ghost"
            onClick={() => setInput(example)}
          >
            {m.reset}
          </Button>
        </div>
      </div>
      <div className={panel + " bg-muted/30 tabular-nums"}>
        <div className="grid min-w-0 gap-3">
          <h2 className="font-medium">{m.expected}</h2>
          <div
            className="grid grid-cols-2 gap-2"
            aria-live="polite"
            aria-atomic="true"
          >
            {players.map((p) => (
              <div key={p} className="grid gap-1 last:text-end">
                <span className="text-sm text-muted-foreground">{m[p]}</span>
                <strong className="text-xl font-semibold sm:text-2xl">
                  <bdi dir="ltr">{result?.expected[p] ?? "—"}</bdi>
                </strong>
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="h-2 overflow-hidden rounded-full bg-muted"
          >
            {result && (
              <div
                className="h-full bg-foreground"
                style={{ width: result.fraction * 100 + "%" }}
              />
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {players.some((p) => fields.some((k) => !input[p][k].trim()))
              ? m.empty
              : m.hint}
          </p>
          <table className="w-full table-fixed text-start">
            <caption className="py-2 text-start font-medium">
              {m.results}
            </caption>
            <thead>
              <tr>
                {[m.outcome, m.a, m.b].map((label) => (
                  <th
                    key={label}
                    scope="col"
                    className="py-2 text-end text-sm font-medium text-muted-foreground first:text-start"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {outcomes.map((o) => (
                <tr key={o} className="border-t">
                  <th
                    scope="row"
                    className="py-2 text-start text-sm font-medium"
                  >
                    {m[o]}
                  </th>
                  {players.map((p) => (
                    <td key={p} className="py-2 text-end">
                      <bdi dir="ltr" className="font-semibold">
                        {result?.[o][p].rating ?? "—"}
                      </bdi>
                      <div className="text-sm text-muted-foreground">
                        <bdi dir="ltr">{result?.[o][p].change}</bdi>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ToolCopyButton
          className={action + " justify-self-start"}
          variant="default"
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
    </fieldset>
  )
}
