import { useEffect, useId, useState } from "react"
import { createPortal } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, Printer, Undo2 } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const meals = ["breakfast", "lunch", "dinner"] as const
type Plan = Record<string, string>
const columns =
  "grid min-w-0 items-center gap-2 md:grid-cols-[9rem_repeat(3,minmax(0,1fr))]"

export default function WeeklyMealPlanner({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [first, setFirst] = useState(1)
  const [plan, setPlan] = useState<Plan>({})
  const [previous, setPrevious] = useState<Plan>()
  const hint = useId()
  const weekday = new Intl.DateTimeFormat(lang, {
    weekday: "long",
    timeZone: "UTC",
  })
  const weekdays = Array.from({ length: 7 }, (_, day) => {
    return { day, name: weekday.format(Date.UTC(2024, 0, 7 + day)) }
  })
  const days = [...weekdays.slice(first), ...weekdays.slice(0, first)]
  const items = (plan.list ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
  function edit(key: string, value: string) {
    setPrevious(undefined)
    setPlan({ ...plan, [key]: value })
  }
  return (
    <div
      data-tool="weekly-meal-planner"
      className="grid min-w-0 gap-4 wrap-anywhere"
    >
      <div className="grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-2 sm:flex sm:flex-wrap sm:items-end">
        <label className="grid min-w-0 gap-2 text-sm font-medium max-sm:col-span-full">
          {m.first}
          <select
            className="h-11 min-w-0 rounded-lg border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
            value={first}
            onChange={(e) => setFirst(Number(e.target.value))}
          >
            {weekdays.map(({ day, name }) => (
              <option key={day} value={day}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <Button
          className="h-auto min-h-11 min-w-0 py-1 whitespace-normal max-sm:max-w-36 sm:ms-auto"
          variant="outline"
          disabled={!previous && !Object.values(plan).some(Boolean)}
          onClick={() => {
            setPrevious(previous ? undefined : plan)
            setPlan(previous ?? {})
          }}
        >
          {previous ? <Undo2 /> : <Eraser />}
          {previous ? m.undo : m.clear}
        </Button>
        <Button
          className="h-auto min-h-11 min-w-0 py-1 whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <div className="grid min-w-0 gap-4 md:gap-2">
        <div
          aria-hidden="true"
          className={columns + " hidden text-sm font-medium md:grid"}
        >
          <span>{m.day}</span>
          {meals.map((k) => (
            <span key={k}>{m[k]}</span>
          ))}
        </div>
        {days.map(({ day, name }) => (
          <div key={day} className={columns}>
            <div className="font-medium">{name}</div>
            {meals.map((k) => (
              <label
                key={k}
                className="grid min-w-0 grid-cols-[30%_1fr] items-center gap-2 md:block"
              >
                <span className="text-sm text-muted-foreground md:hidden">
                  {m[k]}
                </span>
                <Textarea
                  aria-label={name + " · " + m[k]}
                  dir="auto"
                  rows={1}
                  className="min-h-11 min-w-0 resize-y md:min-h-16 md:text-base"
                  value={plan[day + k] ?? ""}
                  onChange={(e) => edit(day + k, e.target.value)}
                />
              </label>
            ))}
          </div>
        ))}
      </div>
      <div className="grid min-w-0 gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <label htmlFor={hint + "list"} className="font-medium">
              {m.list}
            </label>
            <p id={hint} className="text-sm text-muted-foreground">
              {m.hint}
            </p>
          </div>
          <ToolCopyButton
            key={plan.list}
            className="h-auto min-h-10 whitespace-normal"
            value={items.join("\n")}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <Textarea
          id={hint + "list"}
          aria-describedby={hint}
          dir="auto"
          className="min-h-32 md:text-base"
          value={plan.list ?? ""}
          onChange={(e) => edit("list", e.target.value)}
        />
      </div>
      {ready &&
        createPortal(
          <div className="meal-print">
            <h1>{m.title}</h1>
            <table>
              <thead>
                <tr>
                  <th>{m.day}</th>
                  {meals.map((k) => (
                    <th key={k}>{m[k]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {days.map(({ day, name }) => (
                  <tr key={day}>
                    <th>{name}</th>
                    {meals.map((k) => (
                      <td key={k} dir="auto">
                        {plan[day + k]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <h2>{m.list}</h2>
            <ul>
              {Array.from({ length: Math.max(12, items.length) }, (_, i) => (
                <li key={i}>
                  <bdi>{items[i]}</bdi>
                </li>
              ))}
            </ul>
          </div>,
          document.body
        )}
    </div>
  )
}
