import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  convert,
  display,
  kinds,
  units,
  type Chart,
  type Unit,
  type Kind,
} from "./core/convert"
import type english from "./messages/en.json"
export type Messages = typeof english

const example = {
  kind: "fresh",
  text: "21",
  unit: "grams",
  chart: "weight",
} as const
const select =
  "min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const field = "grid min-w-0 content-end gap-2 text-sm font-medium"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
type Recipe = { kind: Kind; text: string; unit: Unit; chart: Chart }

export default function YeastConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [recipe, setRecipe] = useState<Recipe>(example)
  const { kind, text, unit, chart } = recipe
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const result = convert(text, kind, unit, chart, lang)
  const invalid = !!text.trim() && !result
  const formatted = result?.map(({ type, amounts }) => ({
    type,
    amounts: amounts.map(({ key, value }) => ({
      key,
      label: display(value, key, lang),
    })),
  }))
  const note = chart === "weight" ? m.weightNote : m.brandNote
  const copy = formatted
    ? [
        m[chart],
        note,
        ...formatted.map(
          ({ type, amounts }) =>
            m[type] +
            " — " +
            amounts
              .map(({ key, label }) => m[key] + " \u2066" + label + "\u2069")
              .join(" · ")
        ),
        m.warning,
      ].join("\n")
    : ""
  function changeKind(next: Kind) {
    if (units(next).includes(unit)) setRecipe({ ...recipe, kind: next })
    else {
      setRecipe({ ...recipe, kind: next, unit: "grams", text: "" })
      input.current?.focus()
    }
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-5 [overflow-wrap:anywhere]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-[1.25fr_0.8fr_1fr_1.3fr]">
          <label className={field}>
            {m.type}
            <select
              className={select}
              value={kind}
              onChange={(e) => changeKind(e.target.value as Kind)}
            >
              {kinds.map((type) => (
                <option key={type} value={type}>
                  {m[type]}
                </option>
              ))}
            </select>
          </label>
          <label className={field}>
            {m.amount}
            <Input
              className="min-h-11 text-lg tabular-nums"
              value={text}
              ref={input}
              aria-invalid={invalid}
              aria-describedby={id}
              dir="ltr"
              autoComplete="off"
              placeholder="2 1/4"
              onFocus={(e) => e.target.select()}
              onChange={(e) => setRecipe({ ...recipe, text: e.target.value })}
            />
          </label>
          <label className={field}>
            {m.unit}
            <select
              className={select}
              value={unit}
              onChange={(e) =>
                setRecipe({ ...recipe, unit: e.target.value as Unit })
              }
            >
              {units(kind).map((key) => (
                <option key={key} value={key}>
                  {m[key]}
                </option>
              ))}
            </select>
          </label>
          <label className={field}>
            {m.rule}
            <select
              className={select}
              value={chart}
              onChange={(e) =>
                setRecipe({ ...recipe, chart: e.target.value as Chart })
              }
            >
              {(["weight", "brand"] as const).map((key) => (
                <option key={key} value={key}>
                  {m[key]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            id={id}
            role="status"
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {invalid ? m.invalid : m.hint}
          </p>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setRecipe(text ? { ...recipe, text: "" } : example)
              input.current?.focus()
            }}
          >
            {text ? m.clear : m.example}
          </Button>
        </div>
        <p className="border-t pt-3 text-sm">{note}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">{m.results}</h2>
        <ToolCopyButton
          key={copy}
          value={copy}
          className={action}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
      <div aria-live="polite" className="grid min-w-0 gap-3 md:grid-cols-3">
        {kinds.map((type, i) => (
          <section
            key={type}
            className={
              "grid min-w-0 content-start gap-3 rounded-xl border p-4 " +
              (type === kind ? "bg-muted/50" : "bg-card")
            }
          >
            <h3 className="flex flex-wrap items-center justify-between gap-2 font-semibold">
              {m[type]}
              {type === kind && (
                <span className="text-xs font-normal text-muted-foreground">
                  {m.recipe}
                </span>
              )}
            </h3>
            <dl className="grid gap-2 text-sm">
              {units(type).map((key, j) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-1 first:mb-1 first:border-b first:pb-2"
                >
                  <dt className="text-muted-foreground">{m[key]}</dt>
                  <dd
                    className={
                      key === "grams"
                        ? "text-2xl font-semibold tabular-nums"
                        : "font-medium tabular-nums"
                    }
                  >
                    <bdi dir="ltr">
                      {formatted?.[i]!.amounts[j]!.label ?? "–"}
                    </bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{m.warning}</p>
    </fieldset>
  )
}
