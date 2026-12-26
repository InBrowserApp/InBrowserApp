import { useState } from "react"
import { TextExtractor } from "@workspace/ui/components/tool/text-extractor"
import { Button } from "@workspace/ui/components/ui/button"
import { extractors } from "./core/extract"
import type english from "./messages/en.json"

export type Messages = typeof english
const examples = { digits: "007", point: "-1,234.50", comma: "-1.234,50" }

export default function NumberExtractor({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [format, setFormat] = useState<keyof typeof extractors>("digits")
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]">
      <div
        role="group"
        aria-label={m.format}
        className="flex flex-wrap items-stretch gap-2"
      >
        {(["digits", "point", "comma"] as const).map((key) => (
          <Button
            key={key}
            variant={format === key ? "default" : "outline"}
            aria-pressed={format === key}
            className="h-auto min-h-11 max-w-full flex-wrap gap-x-2 gap-y-0.5 whitespace-normal max-sm:w-full"
            onClick={() => setFormat(key)}
          >
            {m[key]}
            <bdi dir="ltr" className="font-mono text-xs">
              {examples[key]}
            </bdi>
          </Button>
        ))}
      </div>
      <TextExtractor
        lang={lang}
        messages={
          format === "comma"
            ? { ...m, sample: m.sample.replace("-3.50", "-3,50") }
            : m
        }
        previewLimit={{ length: 2000, message: m.preview }}
        inputLimit={{ length: 100000, message: m.limit }}
        defaultUnique={false}
        extract={extractors[format]}
        filename="numbers.txt"
      />
    </div>
  )
}
