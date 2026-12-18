import { useId, useRef, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { modes, reverse, type Mode } from "./core/back"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor = "field-sizing-fixed h-36 resize-y text-base md:h-60 md:text-base"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"

export default function ReverseText({ messages: m }: { messages: Messages }) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState("")
  const [mode, setMode] = useState<Mode>("all")
  const { value, error } = reverse(text, mode)
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5 md:grid-cols-2"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-3 md:col-span-2">
        <Label htmlFor={id + "mode"}>{m.mode}</Label>
        <select
          id={id + "mode"}
          value={mode}
          onChange={(e) => setMode(e.target.value as Mode)}
          className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:w-auto dark:scheme-dark"
        >
          {modes.map((k) => (
            <option key={k} value={k}>
              {m[k]}
            </option>
          ))}
        </select>
      </div>
      <div className="grid min-w-0 content-start gap-2">
        <div className={bar}>
          <Label className="text-base" htmlFor={id}>
            {m.input}
          </Label>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => {
              setText(text ? "" : m.sample)
              source.current!.focus()
            }}
          >
            {text ? <Eraser /> : <FileText />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          ref={source}
          id={id}
          dir="auto"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className={editor}
          value={text}
          placeholder={m.paste}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={error === "long"}
          aria-describedby={error ? id + "error" : undefined}
        />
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
      <div className="grid min-w-0 content-start gap-2">
        <div className={bar}>
          <Label className="text-base" htmlFor={id + "output"}>
            {m.output}
          </Label>
          <ToolCopyButton
            key={value}
            className={action}
            variant="default"
            value={value ?? ""}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <Textarea
          id={id + "output"}
          dir="auto"
          readOnly
          spellCheck={false}
          className={editor}
          value={value ?? ""}
          placeholder={m.preview}
        />
      </div>
    </fieldset>
  )
}
