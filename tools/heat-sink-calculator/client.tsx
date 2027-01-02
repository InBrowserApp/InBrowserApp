/// <reference lib="es2023.intl" />
import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  fields,
  candidateMax,
  candidatePlaces,
} from "./core/heat"
import type english from "./messages/en.json"
export type Messages = typeof english
const units = {
  power: "W",
  ambient: "°C",
  limit: "°C",
  jc: "RθJC · °C/W",
  cs: "RθCS · °C/W",
  sa: "RθSA · °C/W",
}
const card =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const blank = { power: "", ambient: "", limit: "", jc: "", cs: "", sa: "" }
export default function HeatSinkCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(() => example(lang))
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { errors, maximum, status, temperatures } = calculate(input, lang)
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: candidatePlaces + 4,
    useGrouping: false,
  }).format
  const rating = maximum ? format(maximum) + " °C/W" : "—"
  const note =
    maximum === null
      ? m.impossible
      : maximum
        ? m.lower
        : Object.keys(errors).length
          ? ""
          : m.empty
  const rows = temperatures
    ? (["sink", "case", "junction", "margin"] as const).map((k) => ({
        k,
        text: format(temperatures[k]) + " °C",
      }))
    : []
  const line = (label: string, value: string) =>
    label +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy =
    maximum === undefined || errors.sa
      ? ""
      : [
          line(m.maximum, rating),
          note,
          ...rows.map(({ k, text }) => line(m[k], text)),
          ...(status ? [m[status]] : []),
          "",
          ...fields
            .filter((k) => input[k].trim())
            .map((k) =>
              line(
                m[k],
                input[k].trim() +
                  " " +
                  (k === "jc" || k === "cs" || k === "sa" ? "°C/W" : units[k])
              )
            ),
        ].join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={card}>
        <h2 className="font-medium">{m.inputs}</h2>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-2">
          {fields.map((k) => (
            <div
              key={k}
              className={
                "row-span-3 grid min-w-0 grid-rows-subgrid " +
                (k === "power" || k === "sa" ? "col-span-full" : "")
              }
            >
              <label
                htmlFor={id + k}
                className="self-end text-sm font-medium hyphens-auto"
              >
                {m[k]}{" "}
                <bdi dir="ltr" className="inline-block text-muted-foreground">
                  ({units[k]})
                </bdi>
              </label>
              <Input
                id={id + k}
                ref={k === "power" ? first : undefined}
                dir="ltr"
                inputMode={
                  k === "ambient" || k === "limit" ? "text" : "decimal"
                }
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
                value={input[k]}
                aria-invalid={!!errors[k]}
                aria-describedby={
                  errors[k]
                    ? id + k + "error"
                    : k === "sa"
                      ? id + "hint"
                      : undefined
                }
                onChange={(e) =>
                  setInput({
                    ...input,
                    [k]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                  })
                }
              />
              {errors[k] ? (
                <p
                  role="alert"
                  id={id + k + "error"}
                  className="text-sm text-destructive"
                >
                  {m[errors[k]]
                    .replace("{max}", format(k === "sa" ? candidateMax : 10000))
                    .replace(
                      "{digits}",
                      format(k === "sa" ? candidatePlaces : 4)
                    )}
                </p>
              ) : (
                k === "sa" && (
                  <p id={id + "hint"} className="text-sm text-muted-foreground">
                    {m.hint}
                  </p>
                )
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => setInput(example(lang))}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInput(blank)
              first.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={card}>
        <div className={bar}>
          <h2 className="font-medium">{m.maximum}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-3 tabular-nums">
          <strong className="text-3xl">
            <bdi dir="ltr">{rating}</bdi>
          </strong>
          <p
            className={
              maximum === null
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {note}
          </p>
          {status && (
            <>
              <dl className="grid gap-3 border-t pt-4">
                {rows.map(({ k, text }) => (
                  <div
                    key={k}
                    className={
                      bar +
                      (k === "junction" || k === "margin"
                        ? " font-semibold"
                        : " text-sm")
                    }
                  >
                    <dt>{m[k]}</dt>
                    <dd>
                      <bdi dir="ltr">{text}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              <p
                className={
                  status === "below"
                    ? "text-sm text-muted-foreground"
                    : "text-sm text-destructive"
                }
              >
                {m[status]}
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
