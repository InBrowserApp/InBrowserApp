import { useId, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileText } from "@workspace/ui/icons"
import { convertKana, type Conversion } from "./core/convert"
import type { Messages } from "./types"

const directions = {
  romaji: {
    label: "toRomaji",
    output: "romajiOutput",
    example: "がっこうに いきます。\nコンピューターを つかいます。",
  },
  hiragana: {
    label: "toHiragana",
    output: "hiraganaOutput",
    example: "nihongo, matcha, shin'you",
  },
  katakana: {
    label: "toKatakana",
    output: "katakanaOutput",
    example: "ra-men, ko-hi-, konpyu-ta-",
  },
} as const

export default function KanaRomajiConverter({
  messages,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [conversion, setConversion] = useState<Conversion>("romaji")
  const output = useMemo(
    () => convertKana(input, conversion),
    [input, conversion]
  )
  const direction = directions[conversion]
  const kanaInput = conversion === "romaji"

  return (
    <Card>
      <CardContent className="grid gap-5">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.direction}
          </legend>
          <div className="grid gap-1 rounded-lg border bg-muted/40 p-1 min-[380px]:grid-cols-3">
            {Object.entries(directions).map(([value, option]) => (
              <label
                key={value}
                className="grid min-h-10 min-w-0 cursor-pointer place-items-center rounded-md px-2 py-1.5 text-center text-xs font-medium break-words text-muted-foreground hover:bg-muted has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring sm:px-3 sm:text-sm"
              >
                <input
                  className="sr-only"
                  type="radio"
                  name={`${id}-conversion`}
                  value={value}
                  checked={conversion === value}
                  onChange={() => setConversion(value as Conversion)}
                />
                {messages[option.label]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="grid min-w-0 content-end gap-2">
            <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <label htmlFor={`${id}-input`} className="text-base font-medium">
                {kanaInput ? messages.kanaInput : messages.romajiInput}
              </label>
              <Button
                type="button"
                size="sm"
                className="min-h-9"
                variant="ghost"
                onClick={() => {
                  setInput(input ? "" : direction.example)
                  inputRef.current?.focus()
                }}
              >
                {input ? (
                  <Eraser aria-hidden="true" data-icon="inline-start" />
                ) : (
                  <FileText aria-hidden="true" data-icon="inline-start" />
                )}
                {input ? messages.clear : messages.example}
              </Button>
            </div>
            <Textarea
              id={`${id}-input`}
              ref={inputRef}
              dir="ltr"
              lang={kanaInput ? "ja" : "ja-Latn"}
              autoCapitalize="off"
              spellCheck={false}
              placeholder={
                kanaInput
                  ? messages.kanaPlaceholder
                  : messages.romajiPlaceholder
              }
              className="field-sizing-fixed h-36 resize-y leading-relaxed md:h-48 md:text-base"
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
          </div>

          <div className="grid min-w-0 content-end gap-2">
            <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <label htmlFor={`${id}-output`} className="text-base font-medium">
                {messages[direction.output]}
              </label>
              <ToolCopyButton
                value={output}
                variant="default"
                className="min-h-9"
                copyLabel={messages.copy}
                copiedLabel={messages.copied}
                failedLabel={messages.copyFailed}
              />
            </div>
            <Textarea
              id={`${id}-output`}
              dir="ltr"
              lang={kanaInput ? "ja-Latn" : "ja"}
              spellCheck={false}
              placeholder={messages.outputPlaceholder}
              className="field-sizing-fixed h-36 resize-y bg-muted/40 leading-relaxed md:h-48 md:text-base"
              value={output}
              readOnly
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
