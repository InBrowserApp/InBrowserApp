import { useId, useRef, useState } from "react"
import type { FormEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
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
import type { Format, Plan, Timing } from "./core/plan"
import { scheduleCsv } from "./export"
import type { Messages } from "./messages"
import { Bracket, Schedule } from "./results"

const DEFAULT_TIMING: Timing = {
  start: null,
  matchLength: 30,
  changeover: 5,
  areas: 2,
}
const FORMATS = [
  { value: "elimination", label: "singleElimination" },
  { value: "roundRobin", label: "roundRobin" },
] as const
const TIMING_FIELDS = [
  { name: "matchLength", min: 1, max: 1440 },
  { name: "changeover", min: 0, max: 1440 },
  { name: "areas", label: "venues", min: 1, max: MAX_ENTRANTS / 2 },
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
  const resultsHeading = useRef<HTMLHeadingElement>(null)
  const example = Array.from({ length: 6 }, (_, index) =>
    m.entrant.replace("{number}", String(index + 1))
  )
  const [plan, setPlan] = useState(() =>
    makePlan(example, "elimination", DEFAULT_TIMING)
  )
  const [view, setView] = useState<"bracket" | "schedule">("bracket")
  const [roundIndex, setRoundIndex] = useState(0)
  const [entrantError, setEntrantError] = useState(false)
  const matchCount = plan.rounds.reduce(
    (total, round) => total + round.matches.length,
    0
  )
  const isBracket = plan.format === "elimination"

  function showPlan(next: Plan) {
    setPlan(next)
    setView(next.format === "elimination" ? "bracket" : "schedule")
    setRoundIndex(0)
    setEntrantError(false)
  }

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const names = readEntrants(String(data.get("entrants")))
    if (names.length < MIN_ENTRANTS || names.length > MAX_ENTRANTS) {
      setEntrantError(true)
      entrantsInput.current?.focus()
      return
    }
    const start = data.get("start")
    const format = data.get("format") as Format
    showPlan(
      makePlan(names, format, {
        start: start ? Date.parse(String(start)) : null,
        matchLength: Number(data.get("matchLength")),
        changeover: Number(data.get("changeover")),
        areas: Number(data.get("areas")),
      })
    )
    resultsHeading.current?.focus()
  }

  return (
    <div className="grid min-w-0 gap-5">
      <form
        className="grid min-w-0 gap-5 rounded-2xl border bg-card p-3 shadow-sm sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-6"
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
              onChange={() => setEntrantError(false)}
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
        <fieldset className="grid min-w-0 content-start gap-3">
          <legend className="mb-2 text-sm font-semibold">{m.timing}</legend>
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={`${id}-start`}>{m.startDate}</Label>
            <Input
              id={`${id}-start`}
              type="datetime-local"
              name="start"
              aria-describedby={`${id}-start-hint`}
              className="h-9 min-w-0 dark:scheme-dark"
            />
            <p
              id={`${id}-start-hint`}
              className="text-sm text-muted-foreground"
            >
              {m.startHint}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 min-[390px]:grid-cols-3">
            {TIMING_FIELDS.map((field) => (
              <div key={field.name} className="grid min-w-0 content-end gap-2">
                <Label htmlFor={`${id}-${field.name}`}>
                  {m["label" in field ? field.label : field.name]}
                </Label>
                <Input
                  id={`${id}-${field.name}`}
                  type="number"
                  name={field.name}
                  min={field.min}
                  max={field.max}
                  defaultValue={DEFAULT_TIMING[field.name]}
                  required
                  className="h-9 min-w-0"
                />
              </div>
            ))}
          </div>
        </fieldset>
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
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
            onClick={() =>
              downloadBlob(
                new Blob(["\uFEFF", scheduleCsv(plan, m)], {
                  type: "text/csv;charset=utf-8",
                }),
                "tournament-schedule.csv"
              )
            }
          >
            <Download aria-hidden="true" />
            {m.exportCsv}
          </Button>
        </div>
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
