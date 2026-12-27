import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, formats, maxLength, render, type Format } from "./format"
import type english from "./messages/en.json"

export type Messages = typeof english
const sample = "00-00-5E-00-53-AB\n0000.5e00.5302\n00005e00530c"
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 md:row-span-3 md:grid-rows-subgrid"
const editor = "field-sizing-fixed h-32 resize-y font-mono md:h-56 md:text-base"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function MacAddressFormatter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState("")
  const [format, setFormat] = useState<Format>("colon")
  const [lower, setLower] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const result: ReturnType<typeof convert> = blocked
    ? { limit: true }
    : convert(input, format, lower)
  const error = result.limit
    ? m.limit
    : result.invalid
      ? m.invalid.replace("{line}", result.invalid.toLocaleString(lang))
      : ""
  const output = result.text ?? ""
  function update(value: string) {
    setBlocked(false)
    setInput(value)
  }
  function locate(line: number) {
    const field = area.current!
    const lines = input.split("\n")
    const end = lines.slice(0, line).join("\n").length
    field.focus()
    field.setSelectionRange(end - lines[line - 1]!.length, end)
    field.scrollTop =
      (line - 1) * Number.parseFloat(getComputedStyle(field).lineHeight)
  }
  return (
    <fieldset
      data-mac-formatter=""
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2"
      data-suppress-language-suggestion={!!input || undefined}
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="font-medium" htmlFor={id}>
            {m.input}
          </label>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              update(input ? "" : sample)
              area.current?.focus()
            }}
          >
            {input ? (
              <>
                <Eraser />
                {m.clear}
              </>
            ) : (
              <>
                <BookOpen />
                {m.example}
              </>
            )}
          </Button>
        </div>
        <div className="grid min-w-0 content-start gap-2">
          <Textarea
            id={id}
            ref={area}
            value={input}
            className={editor}
            wrap="off"
            dir="ltr"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            placeholder={sample}
            aria-describedby={id + "hint"}
            aria-invalid={!!error}
            onChange={(e) => update(e.target.value)}
            onPaste={(e) => {
              const field = e.currentTarget
              if (
                input.length -
                  field.selectionEnd +
                  field.selectionStart +
                  e.clipboardData.getData("text/plain").replace(/\r\n/g, "\n")
                    .length >
                maxLength
              ) {
                e.preventDefault()
                setBlocked(true)
              }
            }}
          />
          <div id={id + "hint"} className="text-sm text-muted-foreground">
            {error ? (
              <div className="flex flex-wrap items-center gap-1">
                <span role="alert" className="text-destructive">
                  {error}
                </span>
                {result.invalid && (
                  <Button
                    variant="link"
                    className={action + " px-0"}
                    onClick={() => locate(result.invalid!)}
                  >
                    {m.locate}
                  </Button>
                )}
              </div>
            ) : (
              m.hint
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
          <label className="grid min-w-0 grow gap-1.5 text-sm font-medium">
            {m.format}
            <select
              dir="ltr"
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 font-mono text-base font-normal dark:scheme-dark"
              value={format}
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              {formats.map((f) => (
                <option key={f} value={f}>
                  {render("00005E0053AB", f, lower)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-11 items-center gap-2 text-sm font-medium">
            <input
              className="size-4 shrink-0 accent-primary dark:scheme-dark"
              type="checkbox"
              checked={lower}
              onChange={(e) => setLower(e.target.checked)}
            />
            {m.lower}
          </label>
        </div>
      </div>
      <div className={panel}>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
          <label htmlFor={id + "output"} className="font-medium">
            {m.output}
          </label>
          <span role="status" className="text-sm text-muted-foreground">
            {output &&
              m.count.replace("{count}", result.count!.toLocaleString(lang))}
          </span>
        </div>
        <Textarea
          id={id + "output"}
          readOnly
          dir={output ? "ltr" : "auto"}
          className={editor}
          value={output}
          spellCheck={false}
          wrap="off"
          placeholder={m.empty}
        />
        <div className="flex flex-wrap items-end gap-2">
          <ToolCopyButton
            key={output}
            size="default"
            variant="default"
            className={action}
            value={output}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            className={action}
            disabled={!output}
            variant="outline"
            onClick={() =>
              downloadBlob(
                new Blob([output], { type: "text/plain;charset=utf-8" }),
                "mac-addresses.txt"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
    </fieldset>
  )
}
