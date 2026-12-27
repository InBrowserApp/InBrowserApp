import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { generate, maxLength, modes, sample, type Mode } from "./core/pattern"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex min-h-10 flex-wrap items-center justify-between gap-2"
const editor = "field-sizing-fixed h-40 resize-y font-mono text-base md:h-56"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function ListToRegex({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [mode, setMode] = useState<Mode>("exact")
  const [trim, setTrim] = useState(true)
  const [rejected, setRejected] = useState(false)
  const result = rejected ? null : generate(text, mode, trim)
  const pattern = result?.pattern ?? ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-2">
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
              setRejected(false)
              setText(text ? "" : sample)
              input.current?.focus()
            }}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={input}
          className={editor + " [unicode-bidi:plaintext]"}
          placeholder={m.paste}
          value={text}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          onPaste={(e) => {
            const field = e.currentTarget
            const { selectionStart, selectionEnd } = field
            const pasted = e.clipboardData
              .getData("text/plain")
              .replace(/\r\n?/g, "\n")
            const selected = selectionEnd - selectionStart
            const oversized = text.length - selected + pasted.length > maxLength
            setRejected(oversized)
            if (oversized) return e.preventDefault()
            // Reapply the selection to avoid a Chromium stall on multiline
            // replacement while keeping native paste and undo.
            if (selected) field.setSelectionRange(selectionStart, selectionEnd)
          }}
          onChange={(e) => {
            setRejected(false)
            setText(e.target.value)
          }}
          aria-invalid={text.length > maxLength}
          aria-describedby={!result ? id + "error" : undefined}
        />
        {!result && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {rejected && m.rejected + " "}
            {m.limit}
          </p>
        )}
        <label className="flex flex-wrap items-center gap-2 text-sm">
          {m.mode}
          <select
            className="h-10 min-w-0 grow rounded-lg border border-input bg-background px-2"
            value={mode}
            onChange={(e) => {
              setRejected(false)
              setMode(e.target.value as Mode)
            }}
          >
            {modes.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex w-fit items-center gap-2 text-sm">
          <Checkbox
            checked={trim}
            onCheckedChange={(v) => {
              setRejected(false)
              setTrim(v === true)
            }}
          />
          {m.trim}
        </label>
      </div>
      <div className={panel}>
        <div className={bar}>
          <label htmlFor={id + "out"} className="font-medium">
            {m.output}
          </label>
          <ToolCopyButton
            value={pattern}
            key={pattern}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <Textarea
          readOnly
          spellCheck={false}
          dir="ltr"
          id={id + "out"}
          className={editor}
          placeholder={result ? m.empty : ""}
          value={pattern}
        />
        {result && pattern && (
          <div
            role="status"
            className="flex flex-wrap justify-between gap-2 text-sm text-muted-foreground"
          >
            <span>
              {m.count.replace("{count}", result.count.toLocaleString(lang))}
            </span>
            <span>
              {m.length.replace(
                "{length}",
                pattern.length.toLocaleString(lang)
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
