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
  const [comparison, setComparison] = useState<Comparison>()
  const [mixed, setMixed] = useState(false)

  function update(side: Side, value: string) {
    setInputs((current) => ({ ...current, [side]: value }))
    setErrors((current) => ({ ...current, [side]: undefined }))
    setMixed(false)
    setComparison(undefined)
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
    const result = compareSitemaps(before.sitemap, after.sitemap)
    setMixed(!result)
    setComparison(result)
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
            onChange={(value) => update(side, value)}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="min-h-11"
          disabled={!inputs.before.trim() || !inputs.after.trim()}
          onClick={() => compare(inputs)}
        >
          <FileDiff data-icon="inline-start" aria-hidden="true" />
          {m.compare}
        </Button>
        {!inputs.before && !inputs.after && (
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
      {mixed && (
        <p role="alert" className="text-sm text-destructive">
          {m.mixedTypes}
        </p>
      )}
      {comparison && (
        <SitemapResults comparison={comparison} messages={m} lang={lang} />
      )}
    </div>
  )
}
