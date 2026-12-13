import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { FieldError, FieldLabel } from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Shuffle, UsersRound } from "@workspace/ui/icons"

import { makeTeams, planTeams, readNames, type Mode } from "./core/teams"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages
const example = "Alex\nSam\nMina\nNoah\nJin\nPriya\nAri\nElena\nLuca\nMaya"

export default function RandomTeamGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [roster, setRoster] = useState("")
  const [mode, setMode] = useState<Mode>("count")
  const [value, setValue] = useState("2")
  const [teams, setTeams] = useState<string[][]>([])
  const [drawNumber, setDrawNumber] = useState(0)
  const names = readNames(roster)
  const plan = planTeams(names.length, mode, value)
  const number = new Intl.NumberFormat(lang).format
  const count = number(names.length)
  const error =
    plan.error && plan.error !== "needNames"
      ? m[plan.error].replace("{count}", count)
      : null
  const heading = (index: number) =>
    m.team.replace("{number}", number(index + 1))
  const preview = plan.error
    ? m.needNames
    : m.preview
        .replace("{teams}", number(plan.count))
        .replace(
          "{size}",
          plan.smallest === plan.largest
            ? number(plan.smallest)
            : number(plan.smallest) + "–" + number(plan.largest)
        )
  const hasResults = teams.length > 0

  function changeRoster(text: string) {
    setRoster(text)
    setTeams([])
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <ToolPanelCard>
        <ToolPanelCardContent className="grid grid-cols-1 items-center gap-5 md:grid-cols-2 md:gap-8">
          <div className="grid min-w-0 gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <FieldLabel htmlFor={id}>{m.names}</FieldLabel>
              {names.length ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => changeRoster("")}
                >
                  <Eraser data-icon="inline-start" />
                  {m.clear}
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => changeRoster(example)}
                >
                  <BookOpen data-icon="inline-start" />
                  {m.example}
                </Button>
              )}
            </div>
            <Textarea
              id={id}
              dir="auto"
              rows={5}
              placeholder={example.split("\n").slice(0, 4).join("\n")}
              aria-describedby={id + "-hint"}
              value={roster}
              onChange={(e) => changeRoster(e.target.value)}
              className="field-sizing-fixed min-h-32 resize-y leading-relaxed md:min-h-48"
              spellCheck={false}
              autoComplete="off"
            />
            <p id={id + "-hint"} className="text-sm text-muted-foreground">
              {m.hint}
            </p>
          </div>
          <form
            className="grid min-w-0 grid-cols-1 gap-4"
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              if (plan.error) return
              setTeams(makeTeams(names, plan.count))
              setDrawNumber((previous) => previous + 1)
            }}
          >
            <div className="flex items-center gap-2 font-medium">
              <UsersRound
                className="size-5 text-muted-foreground"
                aria-hidden="true"
              />
              {m.count.replace("{count}", count)}
            </div>
            <div className="grid min-w-0 grid-cols-1 gap-2">
              <FieldLabel htmlFor={id + "-mode"}>{m.mode}</FieldLabel>
              <div className="flex flex-wrap gap-2">
                <select
                  className="h-10 max-w-full min-w-0 flex-auto rounded-lg border border-input bg-background px-2 text-sm"
                  id={id + "-mode"}
                  value={mode}
                  onChange={(e) => {
                    setMode(e.target.value as Mode)
                    setTeams([])
                  }}
                >
                  <option value="count">{m.byCount}</option>
                  <option value="size">{m.bySize}</option>
                </select>
                <Input
                  type="number"
                  min={1}
                  max={mode === "count" ? names.length : undefined}
                  value={value}
                  className="h-10 w-20 grow text-center tabular-nums sm:grow-0"
                  inputMode="numeric"
                  aria-label={mode === "count" ? m.byCount : m.size}
                  aria-invalid={!!error}
                  aria-describedby={id + "-plan"}
                  onChange={(e) => {
                    setValue(e.target.value)
                    setTeams([])
                  }}
                />
              </div>
              {error ? (
                <FieldError id={id + "-plan"}>{error}</FieldError>
              ) : (
                <p className="text-sm text-muted-foreground" id={id + "-plan"}>
                  {preview}
                </p>
              )}
            </div>
            <Button
              className="h-auto min-h-10 whitespace-normal"
              type="submit"
              disabled={!!plan.error}
            >
              <Shuffle data-icon="inline-start" />
              {hasResults ? m.shuffle : m.generate}
            </Button>
          </form>
        </ToolPanelCardContent>
      </ToolPanelCard>
      {hasResults && (
        <section aria-labelledby={id + "-result"} className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id={id + "-result"}
              className="font-heading text-lg font-semibold"
            >
              {m.result}
            </h2>
            <ToolCopyButton
              key={drawNumber}
              value={() =>
                teams
                  .map((team, index) => [heading(index), ...team].join("\n"))
                  .join("\n\n")
              }
              className="h-auto min-h-7 max-w-full whitespace-normal"
              copyLabel={m.copy}
              copiedLabel={m.copied}
            />
          </div>
          <div
            aria-live="polite"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]"
          >
            {teams.map((team, index) => (
              <article
                key={index}
                className="min-w-0 overflow-hidden rounded-xl border bg-card"
              >
                <h3 className="flex items-center justify-between gap-2 bg-muted/60 px-4 py-2.5 text-sm font-semibold">
                  {heading(index)}
                  <span className="rounded-full border bg-background px-2 py-0.5 text-xs tabular-nums">
                    {number(team.length)}
                  </span>
                </h3>
                <ul className="space-y-1.5 p-4 text-sm">
                  {team.map((name, i) => (
                    <li key={i} className="[overflow-wrap:anywhere]">
                      <bdi>{name}</bdi>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
