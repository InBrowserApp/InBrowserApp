import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Box, Check } from "@workspace/ui/icons"
import { EXAMPLE, readAlgorithm } from "./core/algorithm"
import type { Result } from "./core/algorithm"
import type { Messages } from "./messages"
import { CubeViewport } from "./viewport"

const EXAMPLE_TEXT = EXAMPLE.join(" ")
const EXAMPLE_SEQUENCE = { moves: EXAMPLE, setup: [] }

export default function RubiksCubeAlgorithmAnimator({
  messages: m,
}: {
  messages: Messages
}) {
  const [algorithm, setAlgorithm] = useState(EXAMPLE_TEXT)
  const [setup, setSetup] = useState("")
  const [sequence, setSequence] = useState(EXAMPLE_SEQUENCE)
  const [error, setError] = useState<{
    field: "algorithm" | "setup"
    text: string
  } | null>(null)
  const algorithmInput = useRef<HTMLTextAreaElement>(null)
  const setupInput = useRef<HTMLTextAreaElement>(null)
  const validationRequest = useRef(0)
  const id = useId()

  function describe(result: Exclude<Result, { type: "ready" }>) {
    if (result.type === "unsupported")
      return m.unsupported.replace("{move}", result.move)
    return result.type === "long" ? m.tooLong : m.invalid
  }

  async function apply() {
    const request = ++validationRequest.current
    try {
      const [main, initial] = await Promise.all([
        readAlgorithm(algorithm),
        readAlgorithm(setup),
      ])
      if (request !== validationRequest.current) return
      if (main.type !== "ready") {
        setError({ field: "algorithm", text: describe(main) })
        algorithmInput.current?.focus()
        return
      }
      if (initial.type !== "ready") {
        setError({ field: "setup", text: describe(initial) })
        setupInput.current?.focus()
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
        <div className="grid gap-2">
          <Label htmlFor={`${id}-algorithm`}>{m.algorithm}</Label>
          <Textarea
            ref={algorithmInput}
            id={`${id}-algorithm`}
            dir="ltr"
            rows={4}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-invalid={error?.field === "algorithm"}
            aria-describedby={
              error?.field === "algorithm" ? `${id}-error` : undefined
            }
            className="field-sizing-fixed min-h-24 resize-y font-mono text-sm"
            value={algorithm}
            onChange={(event) => {
              validationRequest.current++
              setAlgorithm(event.target.value)
              setError(null)
            }}
          />
          {error?.field === "algorithm" && (
            <p
              id={`${id}-error`}
              role="alert"
              className="text-sm text-destructive"
            >
              {error.text}
            </p>
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-setup`}>{m.setup}</Label>
          <Textarea
            ref={setupInput}
            id={`${id}-setup`}
            dir="ltr"
            rows={2}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-invalid={error?.field === "setup"}
            aria-describedby={`${id}-setup-hint${error?.field === "setup" ? ` ${id}-error` : ""}`}
            className="field-sizing-fixed min-h-16 resize-y font-mono text-sm"
            value={setup}
            onChange={(event) => {
              validationRequest.current++
              setSetup(event.target.value)
              setError(null)
            }}
          />
          <p id={`${id}-setup-hint`} className="text-xs text-muted-foreground">
            {m.setupHint}
          </p>
          {error?.field === "setup" && (
            <p
              id={`${id}-error`}
              role="alert"
              className="text-sm text-destructive"
            >
              {error.text}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="submit">
            <Check aria-hidden="true" />
            {m.apply}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              validationRequest.current++
              setAlgorithm(EXAMPLE_TEXT)
              setSetup("")
              setSequence({ ...EXAMPLE_SEQUENCE })
              setError(null)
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
