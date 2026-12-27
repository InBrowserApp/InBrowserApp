import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input as DateField } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  example,
  minStart,
  maxStart,
  type DateInput,
  type Input,
} from "./stays"
import { Estimate } from "./result"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const hint = "text-sm text-muted-foreground"
const error = "text-sm text-destructive"
const row = "grid min-w-0 gap-2 min-[400px]:grid-cols-2 [&_label]:self-end"

export default function SchengenCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const next = useRef(1)
  const [input, setInput] = useState(blank)
  const [ready, setReady] = useState(false)
  const [revision, setRevision] = useState(0)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input)
  const empty =
    input.start === "" &&
    input.end === "" &&
    input.stays.every((s) => s.entry === "" && s.exit === "")
  function update(change: Partial<Input>) {
    setInput((current) => ({ ...current, ...change }))
  }
  function field(k: "start" | "end" | "entry" | "exit", index?: number) {
    const stay = index === undefined ? undefined : input.stays[index]
    const key = stay?.id ?? k
    const name = id + k + key
    const issue = errors[key]
    const value = k === "start" || k === "end" ? input[k] : stay![k]
    function change(text: DateInput) {
      if (stay)
        update({
          stays: input.stays.map((s) => (s === stay ? { ...s, [k]: text } : s)),
        })
      else update({ [k]: text })
    }
    function check(el: HTMLInputElement) {
      const text = el.validity.badInput ? null : el.value
      if (text !== value) change(text)
    }
    return (
      <div className="grid min-w-0 gap-1.5 min-[400px]:row-span-2 min-[400px]:grid-rows-subgrid">
        <label htmlFor={name} className="text-sm font-medium">
          {m[k]} {index !== undefined && (index + 1).toLocaleString(lang)}
        </label>
        <DateField
          type="date"
          id={name}
          dir="ltr"
          autoComplete="off"
          min={k === "start" ? minStart : "0001-01-01"}
          max={k === "start" ? maxStart : "9999-12-31"}
          className="h-11 min-w-0 md:text-base dark:scheme-dark"
          value={value ?? ""}
          aria-invalid={!!issue}
          aria-describedby={issue ? id + "error" + key : undefined}
          onChange={(e) => check(e.currentTarget)}
          onBlur={(e) => check(e.currentTarget)}
          onKeyUp={(e) => check(e.currentTarget)}
        />
      </div>
    )
  }
  function feedback(key: string | number) {
    const issue = errors[key]
    return (
      issue && (
        <p id={id + "error" + key} role="alert" className={error}>
          {m[issue]}
        </p>
      )
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      <fieldset key={revision} className={panel} disabled={!ready}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.trip}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput(empty ? example : blank)
              setRevision((v) => v + 1)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className={row}>
          {field("start")}
          {field("end")}
        </div>
        {feedback("start")}
        {feedback("end")}
        <div className="grid gap-2 border-t pt-4">
          <h2 className="font-semibold">{m.history}</h2>
          <p className={hint}>{m.hint}</p>
        </div>
        {input.stays.map((stay, i) => (
          <div key={stay.id} className="grid min-w-0 gap-2">
            <div className="flex min-w-0 items-end gap-2">
              <div className={row + " flex-1"}>
                {field("entry", i)}
                {field("exit", i)}
              </div>
              <Button
                variant="ghost"
                className="size-11"
                aria-label={m.remove.replace(
                  "{n}",
                  (i + 1).toLocaleString(lang)
                )}
                onClick={() =>
                  update({ stays: input.stays.filter((s) => s !== stay) })
                }
              >
                <Trash2 />
              </Button>
            </div>
            {feedback(stay.id)}
          </div>
        ))}
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            const n = next.current++
            update({ stays: [...input.stays, { id: n, entry: "", exit: "" }] })
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <h2 className="font-semibold">{m.plan}</h2>
        {result ? (
          <Estimate result={result} messages={m} lang={lang} />
        ) : (
          !Object.keys(errors).length && <p className={hint}>{m.prompt}</p>
        )}
        <p className={hint}>{m.notice}</p>
      </section>
    </div>
  )
}
