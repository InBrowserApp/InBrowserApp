import { useState, useEffect, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { preview } from "./core/fancy"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = "Mia 24"

export default function FancyTextGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState(example)
  const input = useRef<HTMLTextAreaElement>(null)
  const id = useId()
  const results = preview(text, lang)
  return (
    <div className="grid min-w-0 gap-5 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id}>{m.input}</Label>
          <Button
            variant="ghost"
            size="sm"
            disabled={!ready}
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              setText(text ? "" : example)
              input.current!.focus()
            }}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          ref={input}
          id={id}
          dir="auto"
          value={text}
          disabled={!ready}
          aria-invalid={results === "long"}
          aria-describedby={id + "hint"}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          onChange={(e) => setText(e.target.value)}
          className="field-sizing-fixed min-h-20 text-base md:text-base"
        />
        <div id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </div>
      </div>
      {typeof results === "string" ? (
        <p
          role="status"
          className={
            results === "long" ? "text-destructive" : "text-muted-foreground"
          }
        >
          {m[results]}
        </p>
      ) : (
        <div className="grid min-w-0 gap-3 md:grid-cols-2">
          {results.map(({ id: style, value }) => (
            <section
              key={style}
              className="grid min-w-0 content-start gap-2 rounded-xl border bg-card p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-medium text-muted-foreground">
                  {m.styles[style]}
                </h2>
                <ToolCopyButton
                  key={value}
                  value={value}
                  disabled={!ready}
                  ariaLabel={m.copyStyle.replace("{style}", m.styles[style])}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.failed}
                  className="h-auto min-h-10 whitespace-normal"
                />
              </div>
              <div
                dir="auto"
                role="region"
                aria-label={m.styles[style]}
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Support keyboard scrolling for multiline previews.
                tabIndex={0}
                className="max-h-48 overflow-auto text-2xl leading-relaxed whitespace-pre-wrap focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {value}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
