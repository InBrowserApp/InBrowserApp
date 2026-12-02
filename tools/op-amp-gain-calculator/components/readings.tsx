import { Check, TriangleAlert } from "@workspace/ui/icons"

import { applyLimits, calculateOutput, feedbackFor } from "../core/amplifier"
import { formatNumber, formatResistance } from "../core/quantities"
import type english from "../messages/en.json"

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs wrap-anywhere text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-lg font-semibold wrap-anywhere tabular-nums">
        <bdi>{value}</bdi>
      </dd>
    </div>
  )
}

function Readings({
  solution,
  input,
  reference,
  low,
  high,
  showFeedback,
  locale,
  messages,
}: {
  solution: ReturnType<typeof feedbackFor>
  input: number
  reference: number
  low: number
  high: number
  showFeedback: boolean
  locale: string
  messages: typeof english
}) {
  if (typeof solution === "string")
    return <p className="text-sm text-muted-foreground">{messages[solution]}</p>
  const ideal = calculateOutput(solution.gain, input, reference)
  const limited =
    typeof ideal === "number" ? applyLimits(ideal, low, high) : ideal
  const clipped =
    typeof limited !== "string" && limited.limit !== "withinLimits"
  const StatusIcon = clipped ? TriangleAlert : Check
  return (
    <>
      <dl className="grid grid-cols-2 gap-x-3 gap-y-4">
        <Metric
          label={messages.gain}
          value={`${formatNumber(solution.gain, locale)} V/V`}
        />
        {showFeedback && solution.feedback !== null && (
          <Metric
            label={messages.exactFeedback}
            value={formatResistance(solution.feedback, locale)}
          />
        )}
        {typeof ideal === "number" && (
          <Metric
            label={messages.idealOutput}
            value={`${formatNumber(ideal, locale)} V`}
          />
        )}
        {clipped && (
          <Metric
            label={messages.limitedOutput}
            value={`${formatNumber(limited.output, locale)} V`}
          />
        )}
      </dl>
      {typeof limited === "string" ? (
        <p className="mt-4 text-sm text-muted-foreground">
          {messages[limited]}
        </p>
      ) : (
        <p
          className={`mt-4 flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${clipped ? "border-amber-500/45 bg-amber-500/10" : "bg-muted/35"}`}
        >
          <StatusIcon aria-hidden="true" className="size-4 shrink-0" />
          {messages[limited.limit]}
        </p>
      )}
    </>
  )
}

export { Readings }
