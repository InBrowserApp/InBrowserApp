import { useId, useEffect, useState, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, maxSize } from "./core/effect"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const groups = ["a", "b"] as const
const fields = ["n", "mean", "sd"] as const
const blank = { n: "", mean: "", sd: "" }
const blankInput = { a: blank, b: blank }
export default function CohensDCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(blankInput)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const empty = groups.every((g) => fields.every((k) => !input[g][k].trim()))
  const { result, errors, zero } = calculate(input, lang)
  const isolate = (v: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
  const rows = ["g", "difference", "pooled"] as const
  const copy = result
    ? [
        m.effect,
        ...(["d", ...rows] as const).map(
          (k) => m[k] + " · " + isolate(result[k])
        ),
        ...groups.flatMap((g) => [
          "",
          m[g],
          ...fields.map((k) => m[k] + " · " + isolate(input[g][k].trim())),
        ]),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.groups}</h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              setInput(empty ? example : blankInput)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {groups.map((g) => (
            <span key={g} id={id + g} className="font-semibold">
              {m[g]}
            </span>
          ))}
          {fields.map((k) => (
            <div
              key={k}
              className="col-span-2 grid grid-cols-2 gap-x-3 gap-y-1.5"
            >
              <span id={id + k} className="col-span-2 text-sm font-medium">
                {m[k]}
              </span>
              {groups.map((g) => {
                const error = errors[g][k]
                const errId = id + k + g + "error"
                return (
                  <div key={g} className="grid min-w-0 content-start gap-1.5">
                    <Input
                      dir="ltr"
                      ref={k === "n" && g === "a" ? first : undefined}
                      aria-labelledby={id + g + " " + id + k}
                      inputMode={
                        k === "n" ? "numeric" : k === "sd" ? "decimal" : "text"
                      }
                      autoComplete="off"
                      className="h-11 tabular-nums md:text-base"
                      value={input[g][k]}
                      onChange={(e) =>
                        setInput({
                          ...input,
                          [g]: {
                            ...input[g],
                            [k]: e.target.value.replace(
                              /\p{Bidi_Control}/gu,
                              ""
                            ),
                          },
                        })
                      }
                      aria-invalid={!!error}
                      aria-describedby={error ? errId : undefined}
                    />
                    {error && (
                      <p
                        role="alert"
                        id={errId}
                        className="text-sm text-destructive"
                      >
                        {m[error].replace(
                          "{max}",
                          maxSize.toLocaleString(lang)
                        )}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          className={button}
          disabled={empty}
          onClick={() => setInput({ a: input.b, b: input.a })}
        >
          <ArrowLeftRight />
          {m.swap}
        </Button>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.effect}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {result ? (
          <>
            <output className="grid gap-1 rounded-lg bg-muted p-4">
              <span className="text-sm text-muted-foreground">{m.d}</span>
              <bdi dir="ltr" className="text-2xl font-semibold tabular-nums">
                {result.d}
              </bdi>
            </output>
            <dl className="grid divide-y">
              {rows.map((k) => (
                <div key={k} className={bar + " py-3"}>
                  <dt className="text-sm">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{result[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm text-muted-foreground">{m.hint}</p>
          </>
        ) : zero ? (
          <p role="alert" className="text-sm text-destructive">
            {m.zero}
          </p>
        ) : groups.every((g) => Object.keys(errors[g]).length === 0) ? (
          <p className="rounded-lg bg-muted p-4 text-sm">{m.empty}</p>
        ) : null}
      </section>
    </div>
  )
}
