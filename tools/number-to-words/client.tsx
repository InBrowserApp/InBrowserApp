import { useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert } from "./core/words"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const forms = ["us", "uk", "usd", "check"] as const

export default function NumberToWords({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const example = (1245.5).toLocaleString(lang, {
    useGrouping: false,
    minimumFractionDigits: 2,
  })
  const [text, setText] = useState("")
  const result = convert(text, lang)
  const error =
    result.error && result.error !== "empty" ? m[result.error] : null
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <div className={panel}>
        <div className={bar}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <Button
            variant={text ? "ghost" : "outline"}
            size="sm"
            className={action}
            onClick={() => {
              flushSync(() => setText(text ? "" : example))
              input.current!.focus()
              if (!text) input.current!.select()
            }}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Input
          ref={input}
          id={id}
          dir="ltr"
          inputMode="decimal"
          placeholder={example}
          autoComplete="off"
          spellCheck={false}
          className="h-11 tabular-nums md:text-base"
          value={text}
          onChange={(e) =>
            setText(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
          aria-invalid={!!error}
          aria-describedby={id + "-hint"}
        />
        <p
          id={id + "-hint"}
          aria-live="polite"
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {(error || m.hint).replace("{example}", example)}
        </p>
      </div>
      <div role="status" className="sr-only" lang="en">
        {result.error ? "" : result.us}
      </div>
      {result.error === "empty" && (
        <p className="text-sm text-muted-foreground">{m.empty}</p>
      )}
      {!result.error && (
        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {forms.map((k) => {
            const value = result[k]
            if (!value) return null
            return (
              <section key={k} className={panel}>
                <div className={bar}>
                  <h2 className="font-medium">{m[k]}</h2>
                  <ToolCopyButton
                    key={value}
                    value={value}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.failed}
                    ariaLabel={m.copy + " — " + m[k]}
                    className={action}
                  />
                </div>
                <p lang="en" dir="ltr" className="text-lg leading-relaxed">
                  {value}
                </p>
              </section>
            )
          })}
          {!result.usd && (
            <p className="text-sm text-muted-foreground md:col-span-2">
              {m.money}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
