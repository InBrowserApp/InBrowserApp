import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowLeftRight, BookOpen, Eraser } from "@workspace/ui/icons"
import { convert, sample, jsonSample } from "./core/convert"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const editor = "field-sizing-fixed h-48 resize-y font-mono text-base md:h-64"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function QueryStringToJson({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [reverse, setReverse] = useState(false)
  const attach = useCallback((node: HTMLTextAreaElement | null) => {
    input.current = node
    if (node) setSource(node.value)
  }, [])
  const { text = "", error } = convert(source, reverse)
  const example = reverse ? jsonSample : sample
  const from = reverse ? m.json : m.query
  const to = reverse ? m.query : m.json
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-3 md:grid-cols-[1fr_auto_1fr]">
      <div className={panel}>
        <div className={bar}>
          <label htmlFor={id} className="font-medium">
            {from}
          </label>
          <Button
            size="sm"
            variant={source ? "ghost" : "outline"}
            className={action}
            onClick={() => {
              setSource(source ? "" : example)
              input.current?.focus()
            }}
          >
            {source ? <Eraser /> : <BookOpen />}
            {source ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          ref={attach}
          id={id}
          value={source}
          onChange={(e) => setSource(e.target.value)}
          dir="ltr"
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          className={editor}
          placeholder={reverse ? m.object : m.paste}
          aria-invalid={!!error}
          aria-describedby={id + "hint"}
        />
        <p
          id={id + "hint"}
          role="status"
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {error ? m[error] : reverse ? m.reverseHint : m.hint}
        </p>
      </div>
      <Button
        variant="outline"
        className="h-auto min-h-11 max-w-full justify-self-center whitespace-normal md:mt-4 md:max-w-32 md:flex-col"
        onClick={() => {
          setSource(text || source)
          setReverse(!reverse)
          input.current?.focus()
        }}
      >
        <ArrowLeftRight className="max-md:rotate-90" />
        {m.swap}
      </Button>
      <div className={panel}>
        <div className={bar}>
          <label htmlFor={id + "out"} className="font-medium">
            {to}
          </label>
          <ToolCopyButton
            key={text}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <Textarea
          id={id + "out"}
          readOnly
          dir="ltr"
          value={text}
          spellCheck={false}
          className={editor}
          placeholder={error ? "" : m.empty}
        />
      </div>
    </div>
  )
}
