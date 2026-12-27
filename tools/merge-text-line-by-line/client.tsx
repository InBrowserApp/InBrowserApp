import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowLeftRight, BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { merge } from "./merge"
import type english from "./messages/en.json"

export type Messages = typeof english
const separators = { space: " ", tab: "\t", none: "", custom: "" }
type Mode = keyof typeof separators
const modes = Object.keys(separators) as Mode[]
type InputState = { first: string; second: string; mode: Mode; custom: string }
const blank: InputState = { first: "", second: "", mode: "space", custom: "" }
const sample: InputState = {
  first: "A01\nA02\nA03",
  second: "Blue\n\nRed",
  mode: "custom",
  custom: " - ",
}
const button = "min-h-11 h-auto whitespace-normal max-w-full"
const editor = "field-sizing-fixed resize-y font-mono md:text-base h-32 sm:h-44"

function replaceLargeSelection(e: React.ClipboardEvent<HTMLTextAreaElement>) {
  const field = e.currentTarget
  const { selectionStart, selectionEnd } = field
  // Chromium deletes large selections line by line during native paste.
  if (selectionEnd - selectionStart <= 100_000) return
  const pasted = e.clipboardData.getData("text/plain")
  if (!pasted) return
  e.preventDefault()
  field.setRangeText(pasted, selectionStart, selectionEnd, "end")
  return field.value
}

export default function MergeTextLineByLine({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(blank)
  const { first, second, mode, custom } = input
  const result = merge(
    first,
    second,
    mode === "custom" ? custom : separators[mode]
  )
  const { limit, text } = result
  const preview = text.slice(0, 20000).replace(/[\uD800-\uDBFF]$/, "")
  const filled = first || second
  return (
    <fieldset
      data-line-merger=""
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="ghost"
          className={button + " max-w-[45%]"}
          onClick={() => {
            setInput(filled ? blank : sample)
            document.getElementById(id + "first")?.focus()
          }}
        >
          {filled ? <Eraser /> : <BookOpen />}
          {filled ? m.clear : m.example}
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {(["first", "second"] as const).map((k) => (
          <div key={k} className="grid min-w-0 grid-rows-[1fr_auto] gap-2">
            <label className="text-sm font-medium" htmlFor={id + k}>
              {m[k]}{" "}
              <bdi className="text-muted-foreground tabular-nums">
                {result[k] !== undefined &&
                  `(${result[k].toLocaleString(lang)})`}
              </bdi>
            </label>
            <Textarea
              id={id + k}
              aria-label={m[k]}
              dir="auto"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              wrap="off"
              className={editor}
              value={input[k]}
              onPaste={(e) => {
                const value = replaceLargeSelection(e)
                if (value !== undefined) setInput({ ...input, [k]: value })
              }}
              onChange={(e) => setInput({ ...input, [k]: e.target.value })}
            />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {m.separator}
          <select
            className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={mode}
            onChange={(e) =>
              setInput({ ...input, mode: e.target.value as Mode })
            }
          >
            {modes.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        {mode === "custom" && (
          <Input
            aria-label={m.delimiter}
            placeholder={m.delimiter}
            dir="auto"
            className="h-11 w-44 max-w-full font-mono md:text-base"
            value={custom}
            onChange={(e) => setInput({ ...input, custom: e.target.value })}
          />
        )}
        <Button
          variant="outline"
          className={button + " sm:ms-auto"}
          disabled={!filled}
          onClick={() => setInput({ ...input, first: second, second: first })}
        >
          <ArrowLeftRight />
          {m.swap}
        </Button>
      </div>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.result}</h2>
          <div className="flex flex-wrap gap-2">
            <ToolCopyButton
              key={text}
              size="default"
              variant="default"
              className={button}
              value={text}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
            <Button
              variant="outline"
              className={button}
              disabled={!text}
              onClick={() =>
                downloadBlob(
                  new Blob([text], { type: "text/plain;charset=utf-8" }),
                  "merged.txt"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
        </div>
        {limit ? (
          <p role="alert" className="text-sm text-destructive">
            {m.limit}
          </p>
        ) : text ? (
          <>
            {result.first !== result.second && (
              <p role="status" className="text-sm">
                {m.different}
              </p>
            )}
            {preview !== text && (
              <p className="text-sm text-muted-foreground">{m.preview}</p>
            )}
            <Textarea
              readOnly
              dir="auto"
              aria-label={m.result}
              className={editor}
              wrap="off"
              value={preview}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </fieldset>
  )
}
