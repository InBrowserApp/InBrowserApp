import { useId, useRef, useState } from "react"
import type { FormEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  CalendarDays,
  Download,
  ListTree,
  RotateCcw,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { MAX_ENTRANTS, MIN_ENTRANTS, makePlan, readEntrants } from "./core/plan"
import type { Format, Plan } from "./core/plan"
import { parseStart, scheduleCsv } from "./export"
import type { Messages } from "./messages"
import { PrintPlan } from "./print-plan"
import { Bracket, Schedule } from "./results"
import { DEFAULT_TIMING, TimingFields } from "./timing-fields"

const FORMATS = [
  { value: "elimination", label: "singleElimination" },
  { value: "roundRobin", label: "roundRobin" },
] as const

export default function TournamentBracketScheduler({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const entrantsInput = useRef<HTMLTextAreaElement>(null)
  const startInput = useRef<HTMLInputElement>(null)
  const resultsHeading = useRef<HTMLHeadingElement>(null)
  const example = Array.from({ length: 6 }, (_, index) =>
    m.entrant.replace("{number}", String(index + 1))
  )
  const [plan, setPlan] = useState(() =>
    makePlan(example, "elimination", DEFAULT_TIMING)
  )
  const [view, setView] = useState<"bracket" | "schedule">("bracket")
  const [roundIndex, setRoundIndex] = useState(0)
  const [error, setError] = useState<"entrants" | "start" | null>(null)
  const [pending, setPending] = useState(false)
  const entrantError = error === "entrants"
  const startError = error === "start"
  const matchCount = plan.rounds.reduce(
    (total, round) => total + round.matches.length,
    0
  )
  const isBracket = plan.format === "elimination"

  function showPlan(next: Plan) {
    setPlan(next)
    setView(next.format === "elimination" ? "bracket" : "schedule")
    setRoundIndex(0)
    setError(null)
    setPending(false)
  }

  function download(next: Plan) {
    downloadBlob(
      new Blob(["\uFEFF", scheduleCsv(next, m)], {
        type: "text/csv;charset=utf-8",
      }),
      "tournament-schedule.csv"
    )
  }

  function markPending(event: FormEvent<HTMLFormElement>) {
    setPending(true)
    const invalidInput =
      error === "start" ? startInput.current : entrantsInput.current
    if (error && event.target === invalidInput) setError(null)
  }

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const downloading =
      (event.nativeEvent as SubmitEvent).submitter?.getAttribute("name") ===
      "download"
    if (downloading && !pending) {
      download(plan)
      return
    }
    const data = new FormData(event.currentTarget)
    const names = readEntrants(String(data.get("entrants")))
    if (names.length < MIN_ENTRANTS || names.length > MAX_ENTRANTS) {
      setError("entrants")
      entrantsInput.current?.focus()
      return
    }
    const startValue = String(data.get("start"))
    const start = startValue ? parseStart(startValue) : null
    if (startValue && start === null) {
      setError("start")
      startInput.current?.focus()
      return
    }
    const format = data.get("format") as Format
    const next = makePlan(names, format, {
      start,
      matchLength: Number(data.get("matchLength")),
      changeover: Number(data.get("changeover")),
      areas: Number(data.get("areas")),
    })
    showPlan(next)
    if (downloading) download(next)
    resultsHeading.current?.focus()
  }

  return (
    <div className="grid min-w-0 gap-5">
      <form
        id={`${id}-form`}
        className="grid min-w-0 gap-5 rounded-2xl border bg-card p-3 shadow-sm sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-6"
        onChange={markPending}
        onSubmit={generate}
      >
        <div className="grid min-w-0 content-start gap-4">
          <fieldset className="grid min-w-0 gap-2">
            <legend className="mb-2 text-sm font-semibold">{m.format}</legend>
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
              {FORMATS.map(({ value, label }, index) => (
                <label key={value} className="block min-w-0">
                  <input
                    type="radio"
                    name="format"
                    value={value}
                    className="peer sr-only"
                    defaultChecked={index === 0}
                  />
                  <span className="grid min-h-9 cursor-pointer place-content-center rounded-md border border-transparent px-1.5 py-1 text-center text-sm font-medium text-muted-foreground peer-checked:border-border peer-checked:bg-background peer-checked:text-foreground peer-checked:shadow-xs peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                    {m[label]}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={`${id}-entrants`}>{m.entrants}</Label>
            <Textarea
              ref={entrantsInput}
              id={`${id}-entrants`}
              name="entrants"
              dir="auto"
              rows={6}
              className="field-sizing-fixed min-h-28 resize-y"
              defaultValue={example.join("\n")}
              aria-describedby={`${id}-entrants-hint${entrantError ? ` ${id}-entrants-error` : ""}`}
              aria-invalid={entrantError}
            />
            <p
              id={`${id}-entrants-hint`}
              className="text-sm text-muted-foreground"
            >
              {m.entrantsHint}
            </p>
            {entrantError && (
              <p
                id={`${id}-entrants-error`}
                role="alert"
                className="text-sm text-destructive"
              >
                {m.entrantLimit}
              </p>
            )}
          </div>
        </div>
        <TimingFields
          id={id}
          startInput={startInput}
          startError={startError}
          messages={m}
        />
        <div className="flex min-w-0 flex-wrap gap-2 lg:col-span-2">
          <Button type="submit" className="h-9">
            <CalendarDays aria-hidden="true" />
            {m.generate}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-9"
            onClick={(event) => {
              event.currentTarget.form?.reset()
              showPlan(makePlan(example, "elimination", DEFAULT_TIMING))
            }}
          >
            <RotateCcw aria-hidden="true" />
            {m.loadExample}
          </Button>
        </div>
      </form>

      <section className="grid min-w-0 gap-4 rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
          <div className="grid gap-1">
            <h2
              ref={resultsHeading}
              tabIndex={-1}
              className="w-fit rounded-sm text-base font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {m.results}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isBracket ? m.singleElimination : m.roundRobin}{" "}
              <span aria-hidden="true">·</span> {m.matches}{" "}
              <strong className="text-foreground tabular-nums">
                {matchCount}
              </strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="submit"
              form={`${id}-form`}
              name="download"
              variant="outline"
              className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
            >
              <Download aria-hidden="true" />
              {m.exportCsv}
            </Button>
            <PrintPlan
              disabled={pending}
              id={id}
              lang={lang}
              messages={m}
              plan={plan}
              view={view}
            />
          </div>
        </div>
        {pending && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.pending}
          </p>
        )}
        {isBracket && (
          <div
            role="group"
            aria-label={m.results}
            className="flex min-w-0 flex-wrap gap-1.5"
          >
            <Button
              type="button"
              className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
              variant={view === "bracket" ? "default" : "outline"}
              aria-pressed={view === "bracket"}
              onClick={() => setView("bracket")}
            >
              <ListTree aria-hidden="true" />
              {m.bracket}
            </Button>
            <Button
              type="button"
              className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
              variant={view === "schedule" ? "default" : "outline"}
              aria-pressed={view === "schedule"}
              onClick={() => setView("schedule")}
            >
              <CalendarDays aria-hidden="true" />
              {m.schedule}
            </Button>
          </div>
        )}
        {view === "bracket" ? (
          <Bracket plan={plan} messages={m} />
        ) : (
          <Schedule
            plan={plan}
            roundIndex={roundIndex}
            setRoundIndex={setRoundIndex}
            messages={m}
            lang={lang}
            id={`${id}-round`}
          />
        )}
      </section>
    </div>
  )
}
