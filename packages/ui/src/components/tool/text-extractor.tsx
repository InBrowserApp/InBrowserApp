import { useCallback, useId, useMemo, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

type Messages = {
  input: string
  placeholder: string
  example: string
  sample: string
  clear: string
  unique: string
  output: string
  empty: string
  none: string
  counts: string
  copy: string
  copied: string
  copyFailed: string
  download: string
}

const panel =
  "grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:row-span-3 md:grid-rows-subgrid"
const editor =
  "field-sizing-fixed h-40 resize-y overflow-auto leading-relaxed md:h-60"
const action =
  "h-auto min-h-10 max-w-full whitespace-normal max-[360px]:gap-1 max-[360px]:px-1"

export function TextExtractor({
  lang,
  messages: m,
  extract,
  filename,
  inputLimit,
  previewLimit,
  defaultUnique = true,
  matchKey = (value) => value,
}: Readonly<{
  lang: string
  messages: Messages
  extract: (input: string) => string[]
  filename: string
  defaultUnique?: boolean
  previewLimit?: { length: number; message: string }
  inputLimit?: { length: number; message: string; guardPaste?: boolean }
  matchKey?: (value: string) => string
}>) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const list = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [pasteBlocked, setPasteBlocked] = useState(false)
  const [unique, setUnique] = useState(defaultUnique)
  const readInput = useCallback((node: HTMLTextAreaElement | null) => {
    area.current = node
    // Include text pasted before hydration.
    if (node) setInput(node.value)
  }, [])
  const overLimit = inputLimit && input.length > inputLimit.length
  const limitMessage = (pasteBlocked || overLimit) && inputLimit?.message
  const matches = useMemo(
    () => (overLimit ? [] : extract(input)),
    [extract, input, overLimit]
  )
  const seen = new Set<string>()
  const items = unique
    ? matches.filter((value) => {
        const key = matchKey(value)
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
    : matches
  const output = items.join("\n")
  const limited = previewLimit && items.length > previewLimit.length
  const status = matches.length
    ? m.counts
        .replace("{total}", matches.length.toLocaleString(lang))
        .replace("{count}", items.length.toLocaleString(lang))
    : !overLimit && input.trim()
      ? m.none
      : ""
  const Action = input ? Eraser : BookOpen

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-y-3">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base leading-snug">
            {m.input}
          </Label>
          <Button
            type="button"
            variant={input ? "ghost" : "outline"}
            size="sm"
            className={action}
            onClick={() => {
              setPasteBlocked(false)
              setInput(input ? "" : m.sample)
              area.current?.focus()
            }}
          >
            <Action data-icon="inline-start" />
            {input ? m.clear : m.example}
          </Button>
          {limitMessage && (
            <p
              id={id + "-limit"}
              role="alert"
              className="w-full text-sm text-destructive"
            >
              {limitMessage}
            </p>
          )}
        </div>
        <Textarea
          ref={readInput}
          id={id}
          aria-invalid={overLimit ? true : undefined}
          aria-describedby={limitMessage ? id + "-limit" : undefined}
          dir={input ? "auto" : undefined}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className={editor}
          placeholder={m.placeholder}
          value={input}
          onBlur={() => setPasteBlocked(false)}
          onChange={(event) => {
            setPasteBlocked(false)
            setInput(event.currentTarget.value)
          }}
          onPaste={(event) => {
            if (inputLimit?.guardPaste) {
              const field = event.currentTarget
              const pasted = event.clipboardData.getData("text/plain")
              const selected = field.selectionEnd - field.selectionStart
              if (
                field.value.length - selected + pasted.length >
                inputLimit.length
              ) {
                event.preventDefault()
                setPasteBlocked(true)
                return
              }
              setPasteBlocked(false)
              if (selected > 100_000 && pasted) {
                // Chromium can stall for over a minute deleting a large selection
                // line by line. Replace it in one edit and notify the controlled field.
                event.preventDefault()
                field.setRangeText(
                  pasted,
                  field.selectionStart,
                  field.selectionEnd,
                  "end"
                )
                setInput(field.value)
              }
            }
            list.current?.scrollTo(0, 0)
          }}
        />
        <Label className="min-h-9 cursor-pointer justify-self-start leading-snug">
          <Checkbox
            checked={unique}
            onCheckedChange={(checked) => {
              setUnique(checked === true)
              list.current?.scrollTo(0, 0)
            }}
          />
          {m.unique}
        </Label>
      </div>
      <div className={panel}>
        <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "-output"} className="text-base leading-snug">
            {m.output}
          </Label>
          <span role="status" className="text-sm text-muted-foreground">
            {status}
            {limited && (
              <span className="block" id={id + "-preview"}>
                {previewLimit.message}
              </span>
            )}
          </span>
        </div>
        <Textarea
          ref={list}
          id={id + "-output"}
          readOnly
          dir={output ? "ltr" : undefined}
          spellCheck={false}
          className={editor + " text-sm"}
          placeholder={m.empty}
          aria-describedby={limited ? id + "-preview" : undefined}
          value={
            limited ? items.slice(0, previewLimit.length).join("\n") : output
          }
        />
        <div className="flex flex-wrap items-center gap-2">
          <ToolCopyButton
            key={output}
            value={output}
            variant="default"
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className={action + " grow"}
          />
          <Button
            type="button"
            variant="outline"
            className={action + " grow"}
            disabled={!output}
            onClick={() =>
              downloadBlob(
                new Blob([output], { type: "text/plain;charset=utf-8" }),
                filename
              )
            }
          >
            <Download data-icon="inline-start" />
            {m.download}
          </Button>
        </div>
      </div>
    </div>
  )
}
