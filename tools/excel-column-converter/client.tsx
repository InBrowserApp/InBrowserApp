import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { convert } from "./core/columns"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = "Z AA 52 $BC$7"
const columns = ["letters", "numbers", "indexes"] as const

export default function ExcelColumnConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState("")
  const output = convert(source)
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.source}
          </label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            disabled={!ready}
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
          ref={input}
          id={id}
          dir="ltr"
          disabled={!ready}
          spellCheck={false}
          autoComplete="off"
          className="field-sizing-fixed h-28 resize-y font-mono md:text-base"
          placeholder={example}
          value={source}
          aria-invalid={!!output.error}
          aria-describedby={
            id + "hint" + (output.error ? " " + id + "error" : "")
          }
          onChange={(e) => setSource(e.target.value)}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {output.error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {output.error === "invalid" && (
              <>
                {m.position} {output.position.toLocaleString(lang)} ·{" "}
                <bdi dir="ltr" className="font-mono">
                  {output.token.slice(0, 32)}
                </bdi>
                .{" "}
              </>
            )}
            {m[output.error]}
          </p>
        )}
      </div>
      {output.count ? (
        <div className="grid min-w-0 gap-3">
          <p role="status" className="font-medium">
            {m.count} ({output.count.toLocaleString(lang)})
          </p>
          <div className="grid max-h-96 min-w-0 grid-cols-3 overflow-auto rounded-xl border text-center">
            {columns.map((key) => (
              <div
                key={key}
                className="sticky top-0 grid min-w-0 grid-rows-[1fr_auto] items-center justify-items-center gap-2 border-b bg-muted px-1 py-3 text-sm font-medium sm:flex sm:justify-center sm:px-4"
              >
                <span id={id + key}>{m[key]}</span>
                <ToolCopyButton
                  size="icon-sm"
                  className="size-10"
                  key={output[key]}
                  value={output[key]}
                  ariaLabel={m.copy + " · " + m[key]}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.failed}
                />
              </div>
            ))}
            {columns.map((key) => (
              <pre
                key={key}
                dir="ltr"
                aria-labelledby={id + key}
                className="min-w-0 py-3 font-mono text-sm leading-7 even:bg-muted/20 sm:text-base sm:leading-8"
              >
                {output[key]}
              </pre>
            ))}
          </div>
        </div>
      ) : (
        !output.error && (
          <p
            role="status"
            className="rounded-xl border border-dashed p-5 text-center text-sm text-muted-foreground"
          >
            {m.empty}
          </p>
        )
      )}
    </div>
  )
}
