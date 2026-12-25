import { useEffect, useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { svgDataUrl } from "./core/encode"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect width="48" height="48" rx="12" fill="#2563eb"/>
  <path d="M13 25l7 7 15-16" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
const editor = "field-sizing-fixed min-w-0 resize-y font-mono leading-relaxed"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
function Preview({ url, m }: { url: string; m: Messages }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="flex h-32 items-center justify-center rounded-lg border bg-white [background-image:repeating-conic-gradient(#eee_0_25%,transparent_0_50%)] [background-size:20px_20px] p-3">
      {failed ? (
        <p role="alert" className="text-sm text-black">
          {m.previewError}
        </p>
      ) : (
        url && (
          <img
            className="h-full w-full object-contain"
            alt={m.preview}
            src={url}
            onError={() => setFailed(true)}
          />
        )
      )}
    </div>
  )
}
export default function SvgToCssConverter({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState(example)
  const [format, setFormat] = useState("background-image")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const url = useMemo(() => (ready ? svgDataUrl(text) : ""), [ready, text])
  const empty = !text.trim()
  const invalid = ready && !empty && !url
  const output = !url || format === "data" ? url : `${format}: url("${url}");`
  return (
    <div className="grid min-w-0 gap-5 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base">
            {m.input}
          </Label>
          <Button
            size="sm"
            variant="ghost"
            className={button}
            disabled={!ready}
            onClick={() => {
              setText(empty ? example : "")
              input.current?.focus()
            }}
          >
            {empty ? (
              <>
                <BookOpen />
                {m.example}
              </>
            ) : (
              <>
                <Eraser />
                {m.clear}
              </>
            )}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={input}
          dir="ltr"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          className={editor + " min-h-48 grow md:min-h-80"}
          value={text}
          placeholder={m.placeholder}
          onChange={(e) => setText(e.target.value)}
          disabled={!ready}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "error" : undefined}
        />
        {invalid && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <select
            aria-label={m.format}
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            disabled={!ready}
            className="h-10 max-w-full min-w-0 rounded-lg border border-input bg-background px-2 text-sm font-medium dark:scheme-dark"
          >
            <option dir="ltr" value="background-image">
              background-image
            </option>
            <option dir="ltr" value="mask-image">
              mask-image
            </option>
            <option value="data">{m.data}</option>
          </select>
          <ToolCopyButton
            key={output}
            value={output}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <Textarea
          readOnly
          dir="ltr"
          spellCheck={false}
          aria-label={format === "data" ? m.data : format}
          value={output}
          className={editor + " min-h-40 grow bg-muted/40"}
        />
        <Preview key={url} url={url} m={m} />
      </div>
    </div>
  )
}
