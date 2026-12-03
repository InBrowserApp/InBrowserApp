import { useRef, useState } from "react"
import { example, PART_LIMIT, solveDraft } from "./core/draft"
import type { Draft } from "./core/draft"
import { formatPlan, interpolate } from "./messages"
import type { Messages } from "./messages"
import { Results } from "./results"
import { Settings } from "./settings"
import "./cut-list.css"

export default function CutListOptimizer({
  messages,
  lang,
  title,
}: {
  messages: Messages
  lang: string
  title: string
}) {
  const [{ draft, beforeClear }, setForm] = useState<{
    draft: Draft
    beforeClear?: Draft
  }>(() => ({
    draft: example(messages),
  }))
  const [submission, setSubmission] = useState(() => ({
    draft,
    result: solveDraft(draft),
    sheet: 0,
  }))
  const heading = useRef<HTMLHeadingElement>(null)
  const format = formatPlan(lang, draft.unit)
  const result = submission.draft === draft ? submission.result : undefined
  let errorMessage
  if (result?.error === "invalidPart") {
    errorMessage = interpolate(messages.invalidPart, "id", result.id)
  } else if (result?.error === "tooManyParts") {
    errorMessage = interpolate(
      messages.tooManyParts,
      "limit",
      format.count(PART_LIMIT)
    )
  } else if (result?.error) {
    errorMessage = messages[result.error]
  }

  function generate(next: Draft) {
    const result = solveDraft(next)
    setSubmission({ draft: next, result, sheet: 0 })
    return result
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:items-start">
      <Settings
        draft={draft}
        messages={messages}
        error={errorMessage}
        onChange={(draft) => setForm({ draft })}
        canUndoClear={!!beforeClear}
        onToggleClear={() =>
          setForm(
            beforeClear
              ? { draft: beforeClear }
              : { draft: { ...draft, parts: [] }, beforeClear: draft }
          )
        }
        onReset={() => {
          const next = example(messages)
          setForm({ draft: next })
          generate(next)
        }}
        onSubmit={() => {
          if (generate(draft).plan) heading.current?.focus()
        }}
      />
      <Results
        plan={result?.plan}
        messages={messages}
        title={title}
        format={format}
        sheet={submission.sheet}
        setSheet={(sheet) =>
          setSubmission((previous) => ({ ...previous, sheet }))
        }
        heading={heading}
      />
    </div>
  )
}
