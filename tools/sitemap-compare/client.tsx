import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { FileDiff, FlaskConical } from "@workspace/ui/icons"
import { compareSitemaps, parseSitemap, type Comparison } from "./core/sitemap"
import { example } from "./example"
import type { Messages } from "./messages"
import { SitemapResults } from "./results"
import { XmlInput } from "./xml-input"

const sides = ["before", "after"] as const
type Side = (typeof sides)[number]
type Inputs = Record<Side, string>

export default function SitemapCompare({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [inputs, setInputs] = useState<Inputs>({ before: "", after: "" })
  const [errors, setErrors] = useState<Partial<Record<Side, string>>>({})
  const [outcome, setOutcome] = useState<Comparison | "mixedTypes">()
  const [reading, setReading] = useState({ before: false, after: false })
  const busy = reading.before || reading.after

  function update(side: Side, value: string) {
    setInputs((current) => ({ ...current, [side]: value }))
    setErrors((current) => ({ ...current, [side]: undefined }))
    setOutcome(undefined)
  }

  function compare(next: Inputs) {
    const before = parseSitemap(next.before)
    const after = parseSitemap(next.after)
    if ("error" in before || "error" in after) {
      setErrors({
        before: "error" in before ? m[before.error] : undefined,
        after: "error" in after ? m[after.error] : undefined,
      })
      return
    }
    setErrors({})
    setOutcome(compareSitemaps(before.sitemap, after.sitemap) ?? "mixedTypes")
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid items-start gap-4 sm:grid-cols-2">
        {sides.map((side) => (
          <XmlInput
            key={side}
            label={m[side]}
            xml={inputs[side]}
            error={errors[side]}
            messages={m}
            reading={reading[side]}
            onReadingChange={(value) =>
              setReading((current) => ({ ...current, [side]: value }))
            }
            onChange={(value) => update(side, value)}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="min-h-11"
          disabled={busy || !inputs.before.trim() || !inputs.after.trim()}
          onClick={() => compare(inputs)}
        >
          <FileDiff data-icon="inline-start" aria-hidden="true" />
          {m.compare}
        </Button>
        {!busy && !inputs.before && !inputs.after && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => {
              setInputs(example)
              compare(example)
            }}
          >
            <FlaskConical data-icon="inline-start" aria-hidden="true" />
            {m.example}
          </Button>
        )}
      </div>
      {outcome === "mixedTypes" && (
        <p role="alert" className="text-sm text-destructive">
          {m.mixedTypes}
        </p>
      )}
      {outcome && outcome !== "mixedTypes" && (
        <SitemapResults comparison={outcome} messages={m} lang={lang} />
      )}
    </div>
  )
}
