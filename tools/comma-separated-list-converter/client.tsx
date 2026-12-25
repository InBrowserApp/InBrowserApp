import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowLeftRight, Eraser, FileText } from "@workspace/ui/icons"
import {
  convertList,
  formatList,
  separators,
  type Separator,
} from "./core/list"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor = "field-sizing-fixed h-36 resize-y font-mono md:h-56 md:text-base"
const example = ["0012", "Lee, Sam", 'Size "M"', "0012"]

export default function CommaSeparatedListConverter({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState("")
  const [from, setFrom] = useState<Separator>("lines")
  const [to, setTo] = useState<Separator>("comma")
  const [trim, setTrim] = useState(true)
  const [skip, setSkip] = useState(true)
  const result = convertList(source, from, to, trim, skip)
  const Action = source ? Eraser : FileText
  const select = (
    label: string,
    value: Separator,
    set: (next: Separator) => void
  ) => (
    <label className="grid min-w-0 gap-2 text-sm font-medium">
      {label}
      <select
        disabled={!ready}
        className="h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
        value={value}
        onChange={(e) => set(e.target.value as Separator)}
      >
        {separators.map((key) => (
          <option key={key} value={key}>
            {m[key]}
          </option>
        ))}
      </select>
    </label>
  )
  return (
    <Card className="min-w-0 [overflow-wrap:anywhere]">
      <CardContent className="grid min-w-0 gap-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
          {select(m.from, from, setFrom)}
          <Button
            size="icon"
            variant="outline"
            className="size-11 max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1 max-sm:rotate-90 max-sm:self-center"
            title={m.swap}
            aria-label={m.swap}
            disabled={!ready || from === to}
            onClick={() => {
              setFrom(to)
              setTo(from)
            }}
          >
            <ArrowLeftRight />
          </Button>
          {select(m.to, to, setTo)}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <label className="flex cursor-pointer items-center gap-2">
            <Checkbox
              disabled={!ready}
              checked={trim}
              onCheckedChange={(v) => setTrim(v === true)}
            />
            {m.trim}
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <Checkbox
              disabled={!ready}
              checked={skip}
              onCheckedChange={(v) => setSkip(v === true)}
            />
            {m.skip}
          </label>
        </div>
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          <div className="grid min-w-0 content-start gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={id} className="font-medium">
                {m.source}
              </label>
              <Button
                variant="ghost"
                size="sm"
                disabled={!ready}
                className="h-auto min-h-10 max-w-full whitespace-normal"
                onClick={() => {
                  setSource(source ? "" : formatList(example, from))
                  input.current?.focus()
                }}
              >
                <Action />
                {source ? m.clear : m.example}
              </Button>
            </div>
            <Textarea
              id={id}
              ref={input}
              dir="auto"
              disabled={!ready}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              className={editor}
              placeholder={m.placeholder}
              value={source}
              onChange={(e) => setSource(e.target.value)}
              aria-invalid={Boolean(result.error)}
              aria-describedby={result.error ? id + "-error" : undefined}
            />
            {result.error && (
              <p
                id={id + "-error"}
                className="text-sm text-destructive"
                role="alert"
              >
                {m[result.error]}
              </p>
            )}
          </div>
          <div className="grid min-w-0 content-start gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={id + "-result"} className="font-medium">
                {m.result}
              </label>
              <ToolCopyButton
                key={result.text}
                value={result.text ?? ""}
                variant="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className="h-auto min-h-10 max-w-full whitespace-normal"
              />
            </div>
            <Textarea
              id={id + "-result"}
              dir="auto"
              readOnly
              spellCheck={false}
              className={editor}
              value={result.text ?? ""}
              placeholder={m.preview}
            />
            <p role="status" className="text-sm text-muted-foreground">
              {m.items} · {(result.count ?? 0).toLocaleString(lang)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
