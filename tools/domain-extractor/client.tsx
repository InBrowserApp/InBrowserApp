import { useState } from "react"
import { TextExtractor } from "@workspace/ui/components/tool/text-extractor"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { extractDomains } from "./extract"
import type english from "./messages/en.json"

export type Messages = typeof english

const limit = 1_000_000

export default function DomainExtractor({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const [keep, setKeep] = useState(false)
  const [blocked, setBlocked] = useState(false)
  return (
    <div
      data-domain-editor=""
      onInput={() => setBlocked(false)}
      onBlur={() => setBlocked(false)}
      className="grid min-w-0 grid-cols-1 gap-3 [overflow-wrap:anywhere]"
    >
      <Label className="min-h-10 cursor-pointer justify-self-start leading-snug">
        <Checkbox
          checked={keep}
          onCheckedChange={(value) => setKeep(value === true)}
        />
        {m.keep}
      </Label>
      {blocked && (
        <p className="text-sm text-destructive" role="alert">
          {m.limit}
        </p>
      )}
      <TextExtractor
        onPaste={(event, setInput) => {
          const field = event.currentTarget
          const pasted = event.clipboardData.getData("text/plain")
          const selected = field.selectionEnd - field.selectionStart
          if (field.value.length - selected + pasted.length > limit) {
            event.preventDefault()
            setBlocked(true)
          } else if (selected > 100_000 && pasted) {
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
            setBlocked(false)
          }
        }}
        lang={lang}
        messages={keep ? { ...m, output: m.hosts } : m}
        inputLimit={{ length: limit, message: m.limit }}
        extract={(text) => extractDomains(text, keep)}
        filename={keep ? "hostnames.txt" : "domains.txt"}
      />
    </div>
  )
}
