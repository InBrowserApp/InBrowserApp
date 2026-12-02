import { useId, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"

import { romanizeKorean } from "./core/romanize"
import type english from "./messages/en.json"

export type Messages = Readonly<typeof english>

const EXAMPLE = "안녕하세요!\n한국어를 공부합니다.\n백마, 신라, 서울"

export default function KoreanRomanizationConverter({
  messages,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const outputRef = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const hasInput = input.length > 0
  const output = romanizeKorean(input)

  return (
    <Card>
      <CardContent className="grid gap-5 md:grid-cols-2">
        <div className="grid min-w-0 gap-2 md:row-span-2 md:grid-rows-subgrid">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <label htmlFor={`${id}-input`} className="text-base font-medium">
              {messages.inputLabel}
            </label>
            <div className="flex flex-wrap items-center gap-1">
              <Button
                type="button"
                size="sm"
                className="min-h-9"
                variant="ghost"
                disabled={hasInput}
                onClick={() => {
                  setInput(EXAMPLE)
                  outputRef.current?.focus()
                }}
              >
                <FileText aria-hidden="true" data-icon="inline-start" />
                {messages.exampleLabel}
              </Button>
              <Button
                type="button"
                size="sm"
                className="min-h-9"
                variant="ghost"
                disabled={!hasInput}
                onClick={() => {
                  setInput("")
                  inputRef.current?.focus()
                }}
              >
                <Eraser aria-hidden="true" data-icon="inline-start" />
                {messages.clearLabel}
              </Button>
            </div>
          </div>
          <Textarea
            ref={inputRef}
            id={`${id}-input`}
            dir="auto"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={messages.inputPlaceholder}
            spellCheck={false}
            autoCapitalize="off"
            className="field-sizing-fixed h-36 resize-y leading-relaxed md:h-48 md:text-base"
          />
        </div>
        <div className="grid min-w-0 gap-2 md:row-span-2 md:grid-rows-subgrid">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <label htmlFor={`${id}-output`} className="text-base font-medium">
              {messages.outputLabel}
            </label>
            <ToolCopyButton
              key={output}
              value={output}
              className="min-h-9"
              copyLabel={messages.copyLabel}
              copiedLabel={messages.copiedLabel}
              failedLabel={messages.copyFailedLabel}
            />
          </div>
          <Textarea
            ref={outputRef}
            id={`${id}-output`}
            dir="auto"
            value={output}
            placeholder={messages.outputPlaceholder}
            readOnly
            spellCheck={false}
            className="field-sizing-fixed h-36 resize-y bg-muted/40 leading-relaxed md:h-48 md:text-base"
          />
        </div>
      </CardContent>
    </Card>
  )
}
