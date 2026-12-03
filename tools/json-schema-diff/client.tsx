import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { FileDiff, FlaskConical } from "@workspace/ui/icons"
import { diffSchemas, parseSchema, type Change } from "./core/schema"
import { example } from "./example"
import type { Messages } from "./messages"
import { Results } from "./results"
import { SchemaInput } from "./schema-input"

const sides = ["before", "after"] as const
type Side = (typeof sides)[number]
type Sources = Record<Side, string>

export default function JsonSchemaDiff({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [sources, setSources] = useState<Sources>({ before: "", after: "" })
  const [errors, setErrors] = useState<Partial<Sources>>({})
  const [reading, setReading] = useState({ before: false, after: false })
  const [changes, setChanges] = useState<Change[]>()
  const busy = reading.before || reading.after

  function update(side: Side, value: string) {
    setSources((current) => ({ ...current, [side]: value }))
    setErrors((current) => ({ ...current, [side]: undefined }))
    setChanges(undefined)
  }

  function compare(input: Sources) {
    const before = parseSchema(input.before)
    const after = parseSchema(input.after)
    if ("error" in before || "error" in after) {
      setErrors({
        before: "error" in before ? m[before.error] : undefined,
        after: "error" in after ? m[after.error] : undefined,
      })
      return
    }
    setErrors({})
    setChanges(diffSchemas(before.schema, after.schema))
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid items-start gap-4 sm:grid-cols-2">
        {sides.map((side) => (
          <SchemaInput
            key={side}
            label={m[side]}
            source={sources[side]}
            error={errors[side]}
            reading={reading[side]}
            messages={m}
            onChange={(value) => update(side, value)}
            onReadingChange={(value) =>
              setReading((current) => ({ ...current, [side]: value }))
            }
            onError={() =>
              setErrors((current) => ({ ...current, [side]: m.readError }))
            }
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="min-h-11"
          disabled={busy || !sources.before.trim() || !sources.after.trim()}
          onClick={() => compare(sources)}
        >
          <FileDiff data-icon="inline-start" aria-hidden="true" />
          {m.compare}
        </Button>
        {!busy && !sources.before && !sources.after && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => {
              setSources(example)
              compare(example)
            }}
          >
            <FlaskConical data-icon="inline-start" aria-hidden="true" />
            {m.example}
          </Button>
        )}
      </div>
      {changes && <Results changes={changes} messages={m} lang={lang} />}
    </div>
  )
}
