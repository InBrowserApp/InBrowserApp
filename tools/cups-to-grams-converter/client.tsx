import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  convert,
  ingredients,
  type Ingredient,
  type Size,
  type Unit,
} from "./core/convert"
import type english from "./messages/en.json"
export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
const example = { source: "cups", text: "1 1/2" } as const
export default function CupsToGramsConverter({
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
  const [ingredient, setIngredient] = useState<Ingredient>("flour")
  const [size, setSize] = useState<Size>("us")
  const [input, setInput] = useState<{ source: Unit; text: string }>(example)
  const { source, text } = input
  const {
    weight,
    value,
    invalid: rejected,
  } = convert(text, source, ingredient, size, lang)
  const cups = source === "cups" ? text : value
  const grams = source === "grams" ? text : value
  const empty = !text.trim()
  const [editing, setEditing] = useState<Unit>()
  const incomplete =
    editing === source && /^\p{Nd}+(?:\s+\p{Nd}*)?[/／⁄∕]?$/u.test(text.trim())
  const invalid = rejected && !incomplete
  const isolate = (amount: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + amount + "\u2069" : amount
  const summary = value
    ? `${m[ingredient]} · ${m[size]}\n${m.cups}: ${isolate(cups)} ≈ ${m.grams}: ${isolate(grams)}`
    : ""
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5"
    >
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "ingredient"}>{m.ingredient}</Label>
          <select
            id={id + "ingredient"}
            className={selectClass}
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value as Ingredient)}
          >
            {ingredients.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "size"}>{m.size}</Label>
          <select
            id={id + "size"}
            className={selectClass}
            value={size}
            onChange={(e) => setSize(e.target.value as Size)}
          >
            {(["us", "metric", "small"] as const).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-3">
        <div className="grid gap-4 sm:grid-cols-2">
          {(["cups", "grams"] as const).map((unit) => (
            <div className="grid min-w-0 gap-2" key={unit}>
              <Label htmlFor={id + unit}>{m[unit]}</Label>
              <Input
                ref={unit === "cups" ? first : undefined}
                id={id + unit}
                dir="ltr"
                className="h-12 font-medium tabular-nums md:text-lg"
                value={unit === "cups" ? cups : grams}
                aria-invalid={invalid && source === unit}
                aria-describedby={id + "hint"}
                autoComplete="off"
                onFocus={(e) => {
                  setEditing(unit)
                  e.currentTarget.select()
                }}
                onBlur={() => setEditing(undefined)}
                onChange={(e) =>
                  setInput({ source: unit, text: e.target.value })
                }
              />
            </div>
          ))}
        </div>
        <p
          id={id + "hint"}
          className={
            invalid
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
          role={invalid ? "alert" : undefined}
        >
          {invalid ? m.invalid : m.hint}
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div role="status" className="font-medium tabular-nums">
          <span>{m.reference.replace("{weight}", weight)}</span>
          {value && <span className="sr-only">{summary}</span>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setInput(empty ? example : { source: "cups", text: "" })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
          <ToolCopyButton
            key={summary}
            value={summary}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 whitespace-normal"
          />
        </div>
      </div>
    </fieldset>
  )
}
