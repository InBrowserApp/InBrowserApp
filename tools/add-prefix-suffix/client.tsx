import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { wrapLines } from "./core/lines"
import type english from "./messages/en.json"

export type Messages = typeof english
const editor =
  "field-sizing-fixed h-40 resize-y font-mono text-base md:h-60 md:text-base"
const blank = { source: "", prefix: "", suffix: "" }
const example = {
  source: "news\nabout\ncontact",
  prefix: "https://example.com/",
  suffix: ".html",
}

export default function AddPrefixSuffix({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState(blank)
  const [skip, setSkip] = useState(true)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const fields = node.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("textarea[name], input[name]")
    for (const field of fields) {
      if (field.value)
        setInput((current) => ({ ...current, [field.name]: field.value }))
    }
  }, [])
  const empty = !input.source && !input.prefix && !input.suffix
  const result = wrapLines(input.source, input.prefix, input.suffix, skip)
  const Action = empty ? FileText : Eraser

  return (
    <Card>
      <CardContent ref={hydrate} className="grid min-w-0 gap-5 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "source"} className="text-base">
              {m.source}
            </Label>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="min-h-10"
              onClick={() => {
                setInput(empty ? example : blank)
                setSkip(true)
                source.current?.focus()
              }}
            >
              <Action data-icon="inline-start" />
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <Textarea
            ref={source}
            id={id + "source"}
            name="source"
            autoCapitalize="none"
            autoCorrect="off"
            dir="auto"
            spellCheck={false}
            className={editor}
            value={input.source}
            placeholder={m.paste}
            onChange={(event) =>
              setInput({ ...input, source: event.currentTarget.value })
            }
          />
          <div className="grid grid-cols-2 gap-3">
            {(["prefix", "suffix"] as const).map((key) => (
              <div
                key={key}
                className="row-span-2 grid min-w-0 grid-rows-subgrid gap-2"
              >
                <Label htmlFor={id + key}>{m[key]}</Label>
                <Input
                  name={key}
                  autoCapitalize="none"
                  autoCorrect="off"
                  id={id + key}
                  dir="auto"
                  autoComplete="off"
                  spellCheck={false}
                  className="h-11 font-mono md:text-base"
                  placeholder={key === "prefix" ? "https://" : ".html"}
                  value={input[key]}
                  onChange={(event) =>
                    setInput({ ...input, [key]: event.currentTarget.value })
                  }
                />
              </div>
            ))}
          </div>
          <Label className="min-h-10 cursor-pointer leading-snug">
            <Checkbox
              checked={skip}
              onCheckedChange={(checked) => setSkip(checked === true)}
            />
            {m.skip}
          </Label>
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "result"} className="text-base">
              {m.result}
            </Label>
            <ToolCopyButton
              key={result}
              className="min-h-10"
              variant="default"
              value={result ?? ""}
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
            placeholder={result === null ? undefined : m.preview}
            value={result ?? ""}
          />
          {result === null && (
            <p role="alert" className="text-sm text-destructive">
              {m.large}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
