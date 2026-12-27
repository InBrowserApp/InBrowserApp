import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { repeatText, separators, type Separator } from "./repeat"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 lg:row-span-3 lg:grid-rows-subgrid"
const row = "flex min-h-11 flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const editor = "field-sizing-fixed h-32 resize-y font-mono lg:h-56 md:text-base"
const modes = Object.keys(separators) as Separator[]

export default function TextRepeater({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState("")
  const [count, setCount] = useState("3")
  const [mode, setMode] = useState<Separator>("line")
  const [custom, setCustom] = useState("")
  const {
    error,
    bytes,
    text = "",
    preview = "",
  } = repeatText(
    source,
    count,
    mode === "custom" ? custom : separators[mode],
    lang
  )
  const invalid = error === "invalid"
  return (
    <fieldset
      data-text-repeater=""
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] lg:grid-cols-2"
    >
      <div className={panel}>
        <div className={row}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setSource(source ? "" : "Go")
              setCount("3")
              setMode(source ? "line" : "space")
              setCustom("")
              area.current?.focus()
            }}
          >
            {source ? <Eraser /> : <BookOpen />}
            {source ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={area}
          dir="auto"
          className={editor}
          value={source}
          spellCheck={false}
          placeholder={m.placeholder}
          onChange={(e) => setSource(e.target.value)}
        />
        <div className="grid min-w-0 content-start gap-3">
          <div className="grid min-w-0 items-end gap-3 sm:grid-cols-2">
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.count}
              <Input
                dir="ltr"
                inputMode="numeric"
                className="h-11 font-normal md:text-base"
                value={count}
                onChange={(e) => setCount(e.target.value)}
                aria-invalid={invalid}
                aria-describedby={error ? id + "error" : undefined}
              />
            </label>
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.separator}
              <select
                className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
                value={mode}
                onChange={(e) => setMode(e.target.value as Separator)}
              >
                {modes.map((k) => (
                  <option key={k} value={k}>
                    {m[k]}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {mode === "custom" && (
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.delimiter}
              <Input
                dir="auto"
                className="h-11 font-mono font-normal md:text-base"
                value={custom}
                placeholder=" | "
                onChange={(e) => setCustom(e.target.value)}
              />
            </label>
          )}
          {error && (
            <p
              role="alert"
              id={id + "error"}
              className="text-sm text-destructive"
            >
              {m[error]}
            </p>
          )}
        </div>
      </div>
      <div className={panel}>
        <div className={row}>
          <label htmlFor={id + "out"} className="font-medium">
            {m.result}
          </label>
          <span
            role="status"
            dir="ltr"
            className="text-sm text-muted-foreground tabular-nums"
          >
            {bytes && bytes.toLocaleString(lang) + " B"}
          </span>
        </div>
        <Textarea
          readOnly
          id={id + "out"}
          dir="auto"
          className={editor}
          value={preview}
          spellCheck={false}
          aria-describedby={text !== preview ? id + "preview" : undefined}
        />
        <div className="grid min-w-0 content-start gap-2">
          {text !== preview && (
            <p id={id + "preview"} className="text-sm text-muted-foreground">
              {m.preview}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              key={text}
              className={action}
              value={text}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              variant="outline"
              className={action}
              disabled={!text}
              onClick={() =>
                downloadBlob(
                  new Blob([text], { type: "text/plain;charset=utf-8" }),
                  "repeated.txt"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
      </div>
    </fieldset>
  )
}
