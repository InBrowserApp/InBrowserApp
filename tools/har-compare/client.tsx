import { useMemo } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { FileJson2, FlaskConical } from "@workspace/ui/icons"
import { compareHar } from "./core/har"
import { afterExample, beforeExample } from "./example"
import type en from "./messages/en.json"
import { Results } from "./results"
import { useCapture } from "./use-capture"

export type Messages = typeof en

export default function HarCompare({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const before = useCapture()
  const after = useCapture()
  const baseline = before.capture?.requests
  const followUp = after.capture?.requests
  const comparison = useMemo(() => {
    if (!baseline || !followUp) return undefined
    return {
      rows: compareHar(baseline, followUp),
      beforeCount: baseline.length,
      afterCount: followUp.length,
    }
  }, [baseline, followUp])

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="grid items-start gap-3 sm:grid-cols-2">
        {(["before", "after"] as const).map((side) => {
          const input = side === "before" ? before : after
          return (
            <fieldset key={side} className="min-w-0">
              <legend className="mb-2 text-sm font-semibold">{m[side]}</legend>
              <FileDropPicker
                accept=".har,.json,application/json"
                formats=".har"
                icon={FileJson2}
                name={input.capture?.name ?? ""}
                compactName
                labels={{
                  chooseFile: m.chooseFile,
                  changeFile: m.changeFile,
                  dropHint: m.dropHint,
                }}
                onFile={input.open}
              />
              {input.loading && (
                <p role="status" className="mt-2 text-sm text-muted-foreground">
                  {m.loading}
                </p>
              )}
              {input.error && (
                <p role="alert" className="mt-2 text-sm text-destructive">
                  {m[input.error]}
                </p>
              )}
            </fieldset>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            before.replace({ name: m.exampleBefore, requests: beforeExample })
            after.replace({ name: m.exampleAfter, requests: afterExample })
          }}
        >
          <FlaskConical data-icon="inline-start" aria-hidden="true" />
          {m.example}
        </Button>
        <p className="text-sm text-muted-foreground">{m.privacy}</p>
      </div>
      {comparison && <Results {...comparison} messages={m} lang={lang} />}
    </div>
  )
}
