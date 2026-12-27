import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { removeEmojis } from "./core/emojis"
import type english from "./messages/en.json"

export type Messages = typeof english

const editor = "field-sizing-fixed h-40 resize-y md:h-56"
const header = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function RemoveEmojis({ messages: m }: { messages: Messages }) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [space, setSpace] = useState(false)
  const result = removeEmojis(text, space)
  const copyable = !!result.trim()
  const hasText = !!text.trim()
  const status =
    hasText && (text === result ? m.unchanged : copyable ? null : m.removed)
  return (
    <Card>
      <CardContent className="grid gap-5 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-3">
          <div className={header}>
            <label htmlFor={id} className="font-medium">
              {m.source}
            </label>
            <Button
              size="sm"
              variant="ghost"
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
            id={id}
            ref={source}
            dir="auto"
            spellCheck={false}
            className={editor}
            placeholder={m.paste}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
            <Checkbox
              checked={space}
              onCheckedChange={(v) => setSpace(v === true)}
            />
            {m.space}
          </label>
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <div className={header}>
            <label className="font-medium" htmlFor={id + "result"}>
              {m.result}
            </label>
            <ToolCopyButton
              key={result}
              disabled={!copyable}
              variant="default"
              className={action}
              value={result}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "result"}
            dir="auto"
            readOnly
            spellCheck={false}
            className={editor}
            placeholder={hasText ? "" : m.empty}
            value={result}
          />
          <p
            role="status"
            className="flex min-h-9 items-center text-sm text-muted-foreground empty:sr-only"
          >
            {status}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
