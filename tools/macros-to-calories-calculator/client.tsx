import { useEffect, useState, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, nutrients } from "./core/energy"
import type english from "./messages/en.json"

export type Messages = typeof english
const blank = { carbs: "", protein: "", fat: "", servings: "1" }
const example = { carbs: "46", protein: "8", fat: "18", servings: "2" }
const colors = {
  carbs: "bg-sky-500",
  protein: "bg-violet-500",
  fat: "bg-amber-500",
}
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
export default function MacrosToCaloriesCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(blank)
  const { invalid, result } = calculate(input, lang)
  const empty =
    nutrients.every((key) => !input[key].trim()) && input.servings === "1"
  function reading(text: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  }
  const copy = result
    ? [
        m.total + ": " + reading(result.total),
        m.servings + ": " + input.servings.trim(),
        m.portion + ": " + reading(result.portion),
        ...result.rows.map(
          ({ key, energy, percent }) =>
            m[key] +
            ": " +
            reading(
              (input[key].trim() || "0") + " g · " + energy + " · " + percent
            )
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.input}</h2>
          <Button
            size="sm"
            variant="ghost"
            className={button}
            onClick={() => {
              setInput(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-4">
          {([...nutrients, "servings"] as const).map((key) => (
            <div
              key={key}
              className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1.5"
            >
              <Label className="self-end leading-snug" htmlFor={id + key}>
                {m[key]}
                {key !== "servings" && " (g)"}
              </Label>
              <Input
                id={id + key}
                ref={key === "carbs" ? first : undefined}
                className="h-11 min-w-0 tabular-nums md:text-base"
                dir="ltr"
                autoComplete="off"
                inputMode={key === "servings" ? "numeric" : "decimal"}
                value={input[key]}
                onChange={(e) => setInput({ ...input, [key]: e.target.value })}
                aria-invalid={invalid[key]}
                aria-describedby={invalid[key] ? id + key + "error" : undefined}
              />
              {invalid[key] && (
                <p
                  className="text-sm text-destructive"
                  role="alert"
                  id={id + key + "error"}
                >
                  {key === "servings" ? m.countError : m.invalid}
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.total}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <bdi dir="ltr" className="text-3xl font-semibold">
                  {result.total}
                </bdi>
                <span className="text-sm">
                  {m.portion}{" "}
                  <bdi dir="ltr" className="font-medium">
                    {result.portion}
                  </bdi>
                </span>
              </div>
              <h3 className="border-t pt-3 text-sm font-medium">
                {m.breakdown}
              </h3>
              <div
                aria-hidden="true"
                className="flex h-2 overflow-hidden rounded-full bg-muted"
              >
                {result.rows.map(({ key, share }) => (
                  <span
                    key={key}
                    className={colors[key]}
                    style={{ flexGrow: share ?? 0 }}
                  />
                ))}
              </div>
              {result.rows.map(({ key, energy, percent }) => (
                <div
                  key={key}
                  className="flex flex-wrap items-center gap-2 text-sm"
                >
                  <span
                    className={"size-2 shrink-0 rounded-full " + colors[key]}
                    aria-hidden="true"
                  />
                  <span className="me-auto">{m[key]}</span>
                  <bdi dir="ltr">{energy}</bdi>
                  <bdi
                    dir="ltr"
                    className="min-w-14 text-end text-muted-foreground"
                  >
                    {percent}
                  </bdi>
                </div>
              ))}
            </>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
