import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { FileDiff } from "@workspace/ui/icons"
import { compareSheets } from "./core/compare"
import { chooseKeys } from "./core/table"
import { example } from "./example"
import { CompareInput, useSource } from "./input"
import { KeyIssues, Report } from "./report"
import type { Messages } from "./types"

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [result, setResult] = useState<ReturnType<typeof compareSheets>>()
  const original = useSource(() => setResult(undefined))
  const updated = useSource(() => setResult(undefined))
  const before = original.sheet
  const after = updated.sheet
  const [originalKey, updatedKey] =
    before && after
      ? chooseKeys(before, after, original.selection.key, updated.selection.key)
      : [original.selection.key ?? -1, updated.selection.key ?? -1]
  const canCompare =
    before &&
    after &&
    originalKey >= 0 &&
    updatedKey >= 0 &&
    original.status !== "reading" &&
    updated.status !== "reading"

  function compare() {
    if (!canCompare) return
    setResult(compareSheets(before, after, originalKey, updatedKey))
  }

  function loadExample() {
    original.replace(example.original)
    updated.replace(example.updated)
    setResult(
      compareSheets(
        example.original.sheets[0]!,
        example.updated.sheets[0]!,
        0,
        0
      )
    )
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2">
        <CompareInput
          side="original"
          state={original}
          keyColumn={originalKey}
          messages={m}
        />
        <CompareInput
          side="updated"
          state={updated}
          keyColumn={updatedKey}
          messages={m}
        />
      </div>
      {original.source && updated.source && (
        <p className="text-sm text-muted-foreground">{m.keyHint}</p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          className="min-h-11 w-full sm:min-h-0 sm:w-auto"
          onClick={compare}
          disabled={!canCompare}
        >
          <FileDiff aria-hidden="true" />
          {m.compare}
        </Button>
        {!original.source && !updated.source && (
          <Button
            variant="outline"
            className="min-h-11 w-full sm:min-h-0 sm:w-auto"
            onClick={loadExample}
          >
            {m.example}
          </Button>
        )}
      </div>
      {result?.issues && (
        <KeyIssues issues={result.issues} messages={m} lang={lang} />
      )}
      {result?.differences && (
        <Report differences={result.differences} messages={m} lang={lang} />
      )}
    </div>
  )
}
