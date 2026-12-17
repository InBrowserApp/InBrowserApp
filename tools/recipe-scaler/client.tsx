import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { numberLimit, quantity, scale } from "./core/scale"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function RecipeScaler({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [from, setFrom] = useState("4")
  const [to, setTo] = useState("6")
  const [text, setText] = useState(m.sample)
  const area = useRef<HTMLTextAreaElement>(null)
  const id = useId()
  const empty = !text.trim()
  const a = quantity(from, lang)
  const b = quantity(to, lang)
  const result = a && b ? scale(text, a, b, lang) : null
  const error = !result
    ? from.length > numberLimit || to.length > numberLimit
      ? m.limit
      : m.servings
    : result.error === "limit"
      ? m.limit
      : result.error === "line"
        ? m.line.replace("{line}", result.line.toLocaleString(lang))
        : null
  const output =
    result?.rows?.map((r) => r.amount + " " + r.ingredient).join("\n") ?? ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              [m.from, from, setFrom, a],
              [m.to, to, setTo, b],
            ] as const
          ).map(([label, value, set, valid]) => (
            <label
              key={label}
              className="grid min-w-0 content-end gap-2 text-sm font-medium"
            >
              {label}
              <Input
                className="h-11 font-normal md:text-base"
                dir="ltr"
                inputMode="decimal"
                value={value}
                onChange={(e) => set(e.target.value)}
                aria-invalid={!valid}
                aria-describedby={!valid ? id + "-error" : undefined}
              />
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.ingredients}
          </label>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              if (empty) {
                setText(m.sample)
                setFrom("4")
                setTo("6")
              } else setText("")
              area.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={area}
          className="field-sizing-fixed h-52 leading-7 md:text-base"
          dir="auto"
          value={text}
          placeholder={m.sample}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!result?.error}
          aria-describedby={result?.error ? id + "-error" : id + "-hint"}
        />
        {error && (
          <p
            id={id + "-error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <p className="text-sm text-muted-foreground" id={id + "-hint"}>
          {m.hint}
        </p>
      </section>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={output}
            value={output}
            disabled={!output}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        {output && result?.rows ? (
          <>
            <div
              dir="ltr"
              className="w-fit rounded-lg bg-muted px-3 py-1 text-lg font-semibold tabular-nums"
            >
              × {result.factor}
            </div>
            <ul className="grid min-w-0 divide-y">
              {result.rows.map(({ amount, ingredient }, i) => (
                <li
                  key={i}
                  className="flex min-w-0 flex-wrap items-baseline gap-x-2 py-3"
                >
                  <strong dir="ltr" className="min-w-0 text-lg tabular-nums">
                    {amount}
                  </strong>
                  <bdi className="min-w-0">{ingredient}</bdi>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">{m.note}</p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {error ? "—" : m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
