import { useEffect, useRef, useState } from "react"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { LoaderCircle, TriangleAlert } from "@workspace/ui/icons"

import { Comparison } from "./comparison"
import { strengths } from "./core/filter"
import type { Strength } from "./core/filter"
import type englishMessages from "./messages/en.json"

type Selection = {
  file: File
  strength: Strength
  result?: "processing" | "error" | Blob
}

export default function AudioNoiseReduction({
  messages: m,
}: {
  messages: typeof englishMessages
}) {
  const active = useRef<AbortController>(null)
  const [selection, setSelection] = useState<Selection>()
  useEffect(() => () => active.current?.abort(), [])

  function open(file: File) {
    active.current?.abort()
    setSelection({ file, strength: "medium" })
  }

  async function process(source: Selection) {
    const current = new AbortController()
    active.current = current
    setSelection({ ...source, result: "processing" })
    const result = await import("./media")
      .then(({ reduceNoise }) =>
        reduceNoise(source.file, source.strength, current.signal)
      )
      .catch(() => "error" as const)
    if (!current.signal.aborted) setSelection({ ...source, result })
  }

  const busy = selection?.result === "processing"
  const output = selection?.result instanceof Blob ? selection.result : null

  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <AudioFilePicker
        name={selection?.file.name ?? ""}
        labels={m}
        onFile={open}
      />
      {selection && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <fieldset disabled={busy} className="min-w-0">
              <legend className="mb-2 text-sm font-medium">{m.strength}</legend>
              <div className="grid gap-2 min-[360px]:grid-cols-3">
                {strengths.map((strength) => (
                  <label
                    key={strength}
                    className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm has-checked:border-primary has-checked:bg-primary/5"
                  >
                    <input
                      type="radio"
                      name="noise-reduction-strength"
                      checked={selection.strength === strength}
                      className="size-4 shrink-0 accent-primary"
                      onChange={() =>
                        setSelection({
                          ...selection,
                          strength,
                          result: undefined,
                        })
                      }
                    />
                    {m[strength]}
                  </label>
                ))}
              </div>
            </fieldset>
            {!output && (
              <div className="flex flex-wrap items-center gap-2 border-t pt-4">
                <Button
                  type="button"
                  className="min-h-11 w-full sm:w-auto"
                  disabled={busy}
                  onClick={() => void process(selection)}
                >
                  {busy && (
                    <LoaderCircle
                      data-icon="inline-start"
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  {busy ? m.processing : m.reduce}
                </Button>
                {busy && (
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11 w-full sm:w-auto"
                    onClick={() => {
                      active.current?.abort()
                      setSelection({ ...selection, result: undefined })
                    }}
                  >
                    {m.cancel}
                  </Button>
                )}
              </div>
            )}
            {selection.result === "error" && (
              <Alert variant="destructive">
                <TriangleAlert aria-hidden="true" />
                <AlertDescription>{m.error}</AlertDescription>
              </Alert>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
      <span role="status" className="sr-only">
        {busy ? m.processing : output ? m.ready : null}
      </span>
      {selection && output && (
        <Comparison file={selection.file} output={output} messages={m} />
      )}
    </div>
  )
}
