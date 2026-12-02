import { useId, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Trash2 } from "@workspace/ui/icons"

import { displaySymbol, tabGroups } from "./symbols"

import type Messages from "./messages/en.json"

const example = "[fəˈnɛtɪks]"
const tabNames = Object.keys(tabGroups) as (keyof typeof tabGroups)[]
const symbolFont = "[font-family:Charis,'Doulos_SIL','DejaVu_Sans',sans-serif]"

export default function IpaKeyboard({
  messages,
  dir,
}: Readonly<{ messages: typeof Messages; dir: "ltr" | "rtl" }>) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")

  function insert(symbol: string) {
    const input = editor.current!
    input.setRangeText(symbol, input.selectionStart, input.selectionEnd, "end")
    setText(input.value)
  }

  function clear() {
    const input = editor.current!
    input.setRangeText("", 0, input.value.length, "end")
    setText("")
  }

  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-5">
        <div className="grid min-w-0 gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <label className="font-medium" htmlFor={id}>
              {messages.transcription}
            </label>
            {text ? (
              <Button type="button" variant="ghost" onClick={clear}>
                <Trash2 data-icon="inline-start" aria-hidden="true" />
                {messages.clear}
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                onClick={() => insert(example)}
              >
                {messages.example}
              </Button>
            )}
          </div>
          <Textarea
            ref={editor}
            id={id}
            dir="ltr"
            rows={4}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            onChange={(event) => setText(event.currentTarget.value)}
            placeholder={messages.placeholder}
            data-placeholder-dir={dir}
            className={`field-sizing-fixed min-h-28 text-xl leading-relaxed placeholder:font-sans placeholder:text-base data-[placeholder-dir=rtl]:placeholder:text-right md:text-xl ${symbolFont}`}
          />
          <ToolCopyButton
            value={text}
            copyLabel={messages.copy}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
            variant="default"
            size="default"
            className="min-h-10 max-w-full justify-self-end whitespace-normal"
          />
        </div>

        <Tabs defaultValue="common" dir={dir} className="min-w-0 border-t pt-3">
          <TabsList
            aria-label={messages.keyboard}
            variant="line"
            className="h-auto! max-w-full flex-wrap justify-start gap-x-2 gap-y-1 p-0"
          >
            {tabNames.map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="min-h-10 flex-none px-2 after:bottom-0!"
              >
                {messages[tab]}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabNames.map((tab) => (
            <TabsContent key={tab} value={tab} className="space-y-4 pt-2">
              {tabGroups[tab].map(([label, symbols]) => (
                <div key={symbols}>
                  {label && (
                    <p className="mb-2 font-medium">{messages[label]}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5" dir="ltr">
                    {symbols.split(" ").map((symbol) => {
                      const glyph = displaySymbol(symbol)
                      return (
                        <Button
                          key={symbol}
                          type="button"
                          variant="outline"
                          aria-label={messages.insertSymbol.replace(
                            "{symbol}",
                            glyph
                          )}
                          title={glyph}
                          className={`size-11 p-0 text-xl font-normal hover:border-foreground/30 ${symbolFont}`}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => insert(symbol)}
                        >
                          {glyph}
                        </Button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
