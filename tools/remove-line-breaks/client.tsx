import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { joinLines } from "./core/join-lines"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function RemoveLineBreaks({
  messages,
  lang,
}: Readonly<{ messages: Messages; lang: string }>) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [keepParagraphs, setKeepParagraphs] = useState(true)
  const [addSpaces, setAddSpaces] = useState(
    !["zh-CN", "zh-TW", "ja", "th"].includes(lang)
  )
  const result = useMemo(
    () => joinLines(text, { keepParagraphs, addSpaces }),
    [text, keepParagraphs, addSpaces]
  )
  const ActionIcon = text ? Eraser : FileText

  return (
    <Card>
      <CardContent className="grid gap-5 md:grid-cols-2">
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-base font-medium" htmlFor={id}>
              {messages.source}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setText(text ? "" : messages.sample)
                source.current?.focus()
              }}
            >
              <ActionIcon data-icon="inline-start" aria-hidden="true" />
              {text ? messages.clear : messages.example}
            </Button>
          </div>
          <Textarea
            id={id}
            ref={source}
            dir="auto"
            spellCheck={false}
            className="field-sizing-fixed h-40 resize-y md:h-56"
            placeholder={messages.paste}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <label className="flex cursor-pointer items-center gap-2">
              <Checkbox
                checked={keepParagraphs}
                onCheckedChange={(checked) =>
                  setKeepParagraphs(checked === true)
                }
              />
              {messages.keepParagraphs}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <Checkbox
                checked={addSpaces}
                onCheckedChange={(checked) => setAddSpaces(checked === true)}
              />
              {messages.addSpaces}
            </label>
          </div>
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-base font-medium" htmlFor={`${id}-result`}>
              {messages.result}
            </label>
            <ToolCopyButton
              variant="default"
              value={result}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
              failedLabel={messages.copyFailed}
            />
          </div>
          <Textarea
            id={`${id}-result`}
            dir="auto"
            readOnly
            spellCheck={false}
            className="field-sizing-fixed h-40 resize-y md:h-56"
            placeholder={messages.preview}
            value={result}
          />
        </div>
      </CardContent>
    </Card>
  )
}
