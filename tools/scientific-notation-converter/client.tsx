import { useId, useState, useRef, useCallback } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, decimalMark } from "./core/notation"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function ScientificNotationConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const example = "0" + decimalMark(lang) + "0000456"
  const [input, setInput] = useState(example)
  const field = useRef<HTMLInputElement>(null)
  const readInput = useCallback((node: HTMLInputElement | null) => {
    field.current = node
    if (node) setInput(node.value)
  }, [])
  const result = convert(input, lang)
  const output = typeof result === "object" ? result : null
  const error = typeof result === "string" ? result : null
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id}>{m.input}</Label>
          <Button
            type="button"
            variant="ghost"
            className="min-h-10"
            onClick={() => {
              setInput(input ? "" : example)
              field.current?.focus()
            }}
          >
            {input ? <Eraser /> : <BookOpen />}
            {input ? m.clear : m.example}
          </Button>
        </div>
        <Input
          id={id}
          ref={readInput}
          dir="ltr"
          className="h-12 font-mono md:text-lg"
          value={input}
          placeholder="4.56e-5"
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-invalid={!!error}
          aria-describedby={error ? id + "hint " + id + "error" : id + "hint"}
          onChange={(event) => setInput(event.currentTarget.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        {(["decimal", "scientific", "e", "engineering"] as const).map(
          (format) => {
            const value = output?.[format] ?? ""
            return (
              <div
                key={format}
                className="grid min-w-0 content-start gap-2 rounded-xl border bg-muted/30 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor={id + format} className="leading-snug">
                    {m[format]}
                  </Label>
                  <ToolCopyButton
                    key={value}
                    value={value}
                    size="icon-sm"
                    className="size-10"
                    copyLabel={m.copy.replace("{format}", m[format])}
                    copiedLabel={m.copied}
                    failedLabel={m.failed}
                  />
                </div>
                <output
                  aria-live="off"
                  id={id + format}
                  dir="ltr"
                  className="max-h-36 overflow-auto font-mono text-xl font-medium sm:text-2xl"
                >
                  {value || "—"}
                </output>
              </div>
            )
          }
        )}
      </div>
    </div>
  )
}
