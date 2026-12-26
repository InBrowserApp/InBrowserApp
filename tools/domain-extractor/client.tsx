import { useState } from "react"
import { TextExtractor } from "@workspace/ui/components/tool/text-extractor"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { extractDomains } from "./extract"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function DomainExtractor({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const [keep, setKeep] = useState(false)
  return (
    <div
      data-domain-editor=""
      className="grid min-w-0 grid-cols-1 gap-3 [overflow-wrap:anywhere]"
    >
      <Label className="min-h-10 cursor-pointer justify-self-start leading-snug">
        <Checkbox
          checked={keep}
          onCheckedChange={(value) => setKeep(value === true)}
        />
        {m.keep}
      </Label>
      <TextExtractor
        lang={lang}
        messages={keep ? { ...m, output: m.hosts } : m}
        inputLimit={{ length: 1_000_000, message: m.limit, guardPaste: true }}
        extract={(text) => extractDomains(text, keep)}
        filename={keep ? "hostnames.txt" : "domains.txt"}
      />
    </div>
  )
}
