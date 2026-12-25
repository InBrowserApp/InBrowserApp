import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { countSms } from "./core/sms"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function SmsCharacterCounter({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const result = countSms(text)
  function select(char: string) {
    const start = text.indexOf(char)
    editor.current?.focus()
    editor.current?.setSelectionRange(start, start + char.length)
  }
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="font-medium" htmlFor={id}>
            {m.message}
          </label>
          <Button
            variant="ghost"
            type="button"
            size="sm"
            onClick={() => {
              setText(text ? "" : m.sample)
              editor.current?.focus()
            }}
          >
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          className="field-sizing-fixed h-44 resize-y [unicode-bidi:plaintext] sm:h-60"
          ref={editor}
          id={id}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={m.placeholder}
          spellCheck={false}
          autoComplete="off"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ToolCopyButton
            key={text}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            size="default"
            variant="default"
          />
          <span className="text-sm text-muted-foreground">
            {m.characters} {result.characters.toLocaleString(lang)}
          </span>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-6">
        <div role="status">
          <dl className="grid gap-3 wrap-anywhere">
            <div className="flex items-center justify-between gap-3 border-b pb-3 font-medium">
              <dt>{m.segments}</dt>
              <dd className="shrink-0 text-3xl font-semibold tabular-nums">
                {result.segments.toLocaleString(lang)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <dt>{m.encoding}</dt>
              <dd dir="ltr" className="font-medium">
                {result.unicode ? "Unicode (UTF-16)" : "GSM-7"}
              </dd>
            </div>
            {(["length", "capacity", "remaining"] as const).map((key) => (
              <div
                key={key}
                className="flex items-baseline justify-between gap-2 text-sm"
              >
                <dt>{m[key]}</dt>
                <dd className="shrink-0 font-medium tabular-nums">
                  {result[key].toLocaleString(lang)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {result.special.length > 0 && (
          <div className="grid gap-2 border-t pt-3 text-sm">
            <p>{result.unicode ? m.unicode : m.extended}</p>
            <div className="flex flex-wrap gap-2">
              {result.special.map((char) => (
                <Button
                  key={char}
                  variant="outline"
                  type="button"
                  dir="ltr"
                  onClick={() => select(char)}
                  title={m.select}
                >
                  <span className="sr-only">{m.select} </span>
                  <bdi>{char}</bdi>
                  <span className="font-mono text-xs text-muted-foreground">
                    U+
                    {char
                      .codePointAt(0)!
                      .toString(16)
                      .toUpperCase()
                      .padStart(4, "0")}
                  </span>
                </Button>
              ))}
            </div>
          </div>
        )}
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
    </div>
  )
}
