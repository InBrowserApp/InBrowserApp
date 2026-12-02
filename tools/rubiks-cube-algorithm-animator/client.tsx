import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Box, Check } from "@workspace/ui/icons"
import { EXAMPLE, readAlgorithm } from "./core/algorithm"
import type { Result } from "./core/algorithm"
import type { Messages } from "./messages"
import { CubeViewport } from "./viewport"
import type { Sequence } from "./viewport"

const EXAMPLE_DRAFT = { algorithm: EXAMPLE.join(" "), setup: "" }
const EXAMPLE_SEQUENCE: Sequence = { moves: EXAMPLE, setup: [] }
type Field = keyof typeof EXAMPLE_DRAFT

export default function RubiksCubeAlgorithmAnimator({
  messages: m,
}: {
  messages: Messages
}) {
  const [draft, setDraft] = useState(EXAMPLE_DRAFT)
  const [sequence, setSequence] = useState(EXAMPLE_SEQUENCE)
  const [error, setError] = useState<{ field: Field; text: string } | null>(
    null
  )
  const inputs = {
    algorithm: useRef<HTMLTextAreaElement>(null),
    setup: useRef<HTMLTextAreaElement>(null),
  }
  const validationRequest = useRef(0)
  const id = useId()
  const fields = [
    {
      name: "algorithm",
      label: m.algorithm,
      rows: 4,
      height: "min-h-24",
      hint: null,
    },
    {
      name: "setup",
      label: m.setup,
      rows: 2,
      height: "min-h-16",
      hint: m.setupHint,
    },
  ] as const

  function report(field: Field, result: Exclude<Result, { type: "ready" }>) {
    let text = m.invalid
    if (result.type === "unsupported")
      text = m.unsupported.replace("{move}", result.move)
    else if (result.type === "long") text = m.tooLong
    setError({ field, text })
    inputs[field].current?.focus()
  }

  function clearValidation() {
    validationRequest.current++
    setError(null)
  }

  async function apply() {
    const request = ++validationRequest.current
    try {
      const [main, initial] = await Promise.all([
        readAlgorithm(draft.algorithm),
        readAlgorithm(draft.setup),
      ])
      if (request !== validationRequest.current) return
      if (main.type !== "ready") {
        report("algorithm", main)
        return
      }
      if (initial.type !== "ready") {
        report("setup", initial)
        return
      }
      setSequence({ moves: main.moves, setup: initial.moves })
      setError(null)
    } catch {
      if (request === validationRequest.current)
        setError({ field: "algorithm", text: m.loadError })
    }
  }

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border bg-card p-3 shadow-sm sm:p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-6">
      <CubeViewport sequence={sequence} messages={m} />
      <form
        className="grid min-w-0 content-start gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          void apply()
        }}
      >
        {fields.map(({ name, label, rows, height, hint }) => {
          const fieldId = `${id}-${name}`
          const issue = error?.field === name ? error.text : null
          const hintId = hint ? `${fieldId}-hint` : undefined
          const errorId = issue ? `${fieldId}-error` : undefined
          const description = [hintId, errorId].filter(Boolean).join(" ")
          return (
            <div key={name} className="grid gap-2">
              <Label htmlFor={fieldId}>{label}</Label>
              <Textarea
                ref={inputs[name]}
                id={fieldId}
                dir="ltr"
                rows={rows}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                aria-invalid={issue !== null}
                aria-describedby={description || undefined}
                className={`field-sizing-fixed ${height} resize-y font-mono text-sm`}
                value={draft[name]}
                onChange={(event) => {
                  const value = event.currentTarget.value
                  clearValidation()
                  setDraft((previous) => ({ ...previous, [name]: value }))
                }}
              />
              {hintId && (
                <p id={hintId} className="text-xs text-muted-foreground">
                  {hint}
                </p>
              )}
              {errorId && (
                <p
                  id={errorId}
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {issue}
                </p>
              )}
            </div>
          )
        })}
        <div className="flex flex-wrap gap-2">
          <Button type="submit">
            <Check aria-hidden="true" />
            {m.apply}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              clearValidation()
              setDraft(EXAMPLE_DRAFT)
              setSequence({ ...EXAMPLE_SEQUENCE })
            }}
          >
            <Box aria-hidden="true" />
            {m.example}
          </Button>
        </div>
      </form>
    </div>
  )
}
