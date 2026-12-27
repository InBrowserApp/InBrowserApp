import { useId, useRef, useCallback } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"

export function PairedMeasurements({
  messages: m,
  text,
  setText,
  example,
  issue,
}: {
  messages: { input: string; guide: string; example: string; clear: string }
  text: string
  setText: (text: string) => void
  example: string
  issue: string | null
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const attach = useCallback(
    (node: HTMLTextAreaElement | null) => {
      input.current = node
      if (node) setText(node.value)
    },
    [setText]
  )
  return (
    <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="font-medium">
          {m.input}
        </label>
        <Button
          size="sm"
          variant={text ? "ghost" : "outline"}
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
      <p id={id + "guide"} className="text-sm text-muted-foreground">
        {m.guide}
      </p>
      <Textarea
        id={id}
        ref={attach}
        dir="ltr"
        wrap="off"
        spellCheck={false}
        className="field-sizing-fixed h-52 resize-y font-mono text-base [tab-size:8] md:h-64"
        placeholder={example.split("\n", 3).join("\n")}
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-invalid={!!issue}
        aria-describedby={id + "guide" + (issue ? " " + id + "error" : "")}
      />
      <p
        id={id + "error"}
        aria-live="polite"
        className="text-sm text-destructive empty:sr-only"
      >
        {issue}
      </p>
    </div>
  )
}
