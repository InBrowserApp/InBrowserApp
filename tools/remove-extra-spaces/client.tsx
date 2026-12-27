import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, FileText } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cleanSpaces, defaults, inputLimit } from "./core/spaces"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor =
  "field-sizing-fixed [unicode-bidi:plaintext] h-40 resize-y md:h-60 md:text-base"
const header = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const panel = "grid min-w-0 content-start gap-3"

export default function RemoveExtraSpaces({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const readInput = useCallback((node: HTMLTextAreaElement | null) => {
    source.current = node
    // Preserve text pasted before hydration.
    if (node) setText(node.value)
  }, [])
  const [options, setOptions] = useState(defaults)
  const tooLong = text.length > inputLimit
  const result = tooLong ? "" : cleanSpaces(text, options)
  const removed = text.length - result.length

  return (
    <Card>
      <CardContent className="grid gap-5 [overflow-wrap:anywhere] md:grid-cols-2">
        <div className={panel}>
          <div className={header}>
            <label htmlFor={id} className="font-medium">
              {m.source}
            </label>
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
            id={id}
            ref={readInput}
            value={text}
            dir="auto"
            spellCheck={false}
            placeholder={m.paste}
            className={editor}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={tooLong}
            aria-describedby={tooLong ? id + "error" : undefined}
          />
          {tooLong && (
            <p
              role="alert"
              id={id + "error"}
              className="text-sm text-destructive"
            >
              {m.limit}
            </p>
          )}
          <div className="grid gap-1">
            {(["collapse", "trim", "nbsp", "tabs"] as const).map((key) => (
              <label
                key={key}
                className="flex min-h-9 cursor-pointer items-center gap-2 text-sm"
              >
                <Checkbox
                  checked={options[key]}
                  onCheckedChange={(value) =>
                    setOptions({ ...options, [key]: value === true })
                  }
                />
                {m[key]}
              </label>
            ))}
          </div>
        </div>
        <div className={panel}>
          <div className={header}>
            <label className="font-medium" htmlFor={id + "result"}>
              {m.result}
            </label>
            <ToolCopyButton
              key={result}
              className={action}
              variant="default"
              value={result}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            id={id + "result"}
            value={result}
            dir="auto"
            spellCheck={false}
            readOnly
            placeholder={text ? undefined : m.preview}
            className={editor}
          />
          <div className={header}>
            <p role="status" className="text-sm text-muted-foreground">
              {text &&
                !tooLong &&
                (text === result
                  ? m.unchanged
                  : removed
                    ? m.removed.replace("{count}", removed.toLocaleString(lang))
                    : m.replaced)}
            </p>
            <Button
              variant="outline"
              size="sm"
              className={action}
              disabled={!result}
              onClick={() =>
                downloadBlob(
                  new Blob([result], { type: "text/plain;charset=utf-8" }),
                  "cleaned-text.txt"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
