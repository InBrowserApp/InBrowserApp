import type { CSSProperties } from "react"
import { PrintReportButton } from "@workspace/ui/components/tool/print-report-button"

import type { Plan } from "./core/plan"
import type { Messages } from "./messages"
import { Bracket, Schedule, roundLabel } from "./results"
import "./print.css"

export function PrintPlan({
  disabled,
  id,
  lang,
  messages: m,
  plan,
  view,
}: {
  disabled: boolean
  id: string
  lang: string
  messages: Messages
  plan: Plan
  view: "bracket" | "schedule"
}) {
  return (
    <PrintReportButton label={m.printReport} disabled={disabled}>
      <h1 className="mb-4 text-xl font-semibold">
        {view === "bracket" ? m.bracket : m.schedule}
      </h1>
      {view === "bracket" ? (
        <div
          className="tournament-print-bracket"
          style={{ "--round-columns": plan.rounds.length } as CSSProperties}
        >
          <Bracket plan={plan} messages={m} />
        </div>
      ) : (
        plan.rounds.map((round, index) => (
          <section key={round.number} className="mb-4">
            <h2 className="mb-2 font-semibold">
              {roundLabel(plan, round.number, m)}
            </h2>
            <Schedule
              plan={plan}
              roundIndex={index}
              setRoundIndex={() => {}}
              messages={m}
              lang={lang}
              id={`${id}-print-${index}`}
            />
          </section>
        ))
      )}
    </PrintReportButton>
  )
}
