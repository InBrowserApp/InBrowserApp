import { useId, useMemo, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Link2, Trash2 } from "@workspace/ui/icons"

import { cleanLinks } from "./core/clean"
import type { CleanerMessages } from "./messages"

const example = [
  "https://example.com/search?q=coffee&utm_source=newsletter#results",
  "https://youtu.be/VIDEO_ID?t=90&si=share-id",
].join("\n")

const editorClass = "min-h-40 max-h-[50vh] resize-y font-mono"
const editorAttributes = {
  dir: "ltr",
  spellCheck: false,
  autoCorrect: "off",
  autoCapitalize: "off",
  autoComplete: "off",
} as const

export default function UrlTrackingCleaner({
  lang,
  messages,
}: Readonly<{ lang: string; messages: CleanerMessages }>) {
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const matched = useMemo(() => cleanLinks(source), [source])
  const formatCount = new Intl.NumberFormat(lang).format
  const editing =
    source !== ""
      ? { value: "", label: messages.clear, Icon: Trash2 }
      : { value: example, label: messages.example, Icon: Link2 }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>
            <label htmlFor={`${id}-input`}>{messages.input}</label>
          </CardTitle>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="min-h-11 sm:min-h-0"
            onClick={() => {
              setSource(editing.value)
              input.current?.focus()
            }}
          >
            <editing.Icon data-icon="inline-start" />
            {editing.label}
          </Button>
        </CardHeader>
        <CardContent>
          <Textarea
            {...editorAttributes}
            ref={input}
            id={`${id}-input`}
            className={`${editorClass} rtl:placeholder:text-right rtl:placeholder:[direction:rtl]`}
            placeholder={messages.placeholder}
            value={source}
            onChange={(event) => setSource(event.currentTarget.value)}
          />
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>
            <label htmlFor={`${id}-output`}>{messages.output}</label>
          </CardTitle>
          <ToolCopyButton
            key={matched.text}
            value={matched.text}
            copyLabel={messages.copy}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
            disabled={!matched.validCount}
            className="min-h-11 sm:min-h-0"
          />
        </CardHeader>
        <CardContent className="grid min-w-0 gap-3">
          <Textarea
            {...editorAttributes}
            id={`${id}-output`}
            className={editorClass}
            value={matched.text}
            readOnly
            disabled={!source}
          />
          <div role="status" className="grid gap-2 text-sm empty:absolute">
            {matched.removedCount > 0 && (
              <p className="font-medium">
                {messages.removedCount.replace(
                  "{count}",
                  formatCount(matched.removedCount)
                )}
              </p>
            )}
            {matched.removedCount === 0 &&
              matched.validCount > matched.signedCount && (
                <p>{messages.noTracking}</p>
              )}
            {matched.signedCount > 0 && (
              <p className="text-muted-foreground">
                {messages.signedCount.replace(
                  "{count}",
                  formatCount(matched.signedCount)
                )}
              </p>
            )}
            {matched.otherCount > 0 && (
              <p className="text-muted-foreground">
                {messages.otherCount
                  .replace("{count}", formatCount(matched.otherCount))
                  .split(/(https?:\/\/)/g)
                  .map((text, index) =>
                    index % 2 === 0 ? (
                      text
                    ) : (
                      <bdi key={text} dir="ltr">
                        {text}
                      </bdi>
                    )
                  )}
              </p>
            )}
          </div>
          {matched.removedNames.length > 0 && (
            <ul
              aria-label={messages.removedNames}
              className="flex min-w-0 flex-wrap gap-1.5"
            >
              {matched.removedNames.map((name) => (
                <li
                  className="max-w-full rounded-md bg-muted px-2 py-1 text-xs wrap-anywhere"
                  key={name}
                >
                  <code dir="ltr" className="[unicode-bidi:isolate]">
                    {name}
                  </code>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
