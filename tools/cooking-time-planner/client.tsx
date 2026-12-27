import { useEffect, useId, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  blank,
  sample,
  schedule,
  stages,
  unused,
  type Dish,
  type Messages,
} from "./schedule"
import { Timeline } from "./timeline"
export type { Messages } from "./schedule"

const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const field = "grid min-w-0 gap-1.5 text-sm font-medium"
const input = "h-11 min-w-0 font-normal md:text-base"
const bar = "flex flex-wrap items-center justify-between gap-2"
const hint = "text-sm text-muted-foreground"
const error = "text-sm text-destructive"
const dinner = "18:30"
export default function CookingTimePlanner({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const [time, setTime] = useState(dinner)
  const [dishes, setDishes] = useState(() => sample(m))
  const next = useRef(dishes.length)
  const { groups, errors } = schedule(time, dishes, lang, m)
  const empty = dishes.every(unused)
  function focus(n: number) {
    requestAnimationFrame(() => document.getElementById(id + n)?.focus())
  }
  return (
    <div className="grid min-w-0 items-start gap-4 wrap-anywhere lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-semibold">{m.menu}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              if (empty) setTime(dinner)
              setDishes(empty ? sample(m) : [blank(0)])
              focus(0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <label className={field}>
          {m.time}
          <Input
            type="time"
            dir="ltr"
            className={input + " dark:scheme-dark"}
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-invalid={!time}
            aria-describedby={!time ? id + "time" : undefined}
          />
        </label>
        {!time && (
          <p role="status" id={id + "time"} className={error}>
            {m.timeError}
          </p>
        )}
        <p className={hint}>{m.hint}</p>
        {dishes.map((dish, i) => {
          const n = (i + 1).toLocaleString(lang)
          const issue = errors[dish.id]
          const rowId = id + dish.id
          function change(fields: Partial<Dish>) {
            setDishes(dishes.map((d) => (d === dish ? { ...d, ...fields } : d)))
          }
          return (
            <div key={dish.id} className="grid min-w-0 gap-2 border-t pt-3">
              <div className="flex min-w-0 items-end gap-1">
                <label className={field + " flex-1"}>
                  {m.name} {n}
                  <Input
                    id={rowId}
                    dir="auto"
                    className={input}
                    placeholder={m.dish.replace("{n}", n)}
                    value={dish.name}
                    onChange={(e) => change({ name: e.target.value })}
                  />
                </label>
                <Button
                  variant="ghost"
                  aria-label={m.remove.replace("{n}", n)}
                  className="size-11"
                  disabled={dishes.length === 1 && empty}
                  onClick={() => {
                    const list = dishes.filter((d) => d !== dish)
                    if (!list.length) list.push(blank(0))
                    setDishes(list)
                    focus((list[i] ?? list[i - 1]!).id)
                  }}
                >
                  <Trash2 />
                </Button>
              </div>
              <div className="grid items-end gap-2 min-[416px]:grid-cols-3">
                {stages.map((k) => (
                  <label
                    className={
                      field +
                      " max-[416px]:grid-cols-[1fr_7rem] max-[416px]:items-center"
                    }
                    key={k}
                  >
                    <span>
                      {m[k]}
                      <span className="sr-only"> {n}</span>
                    </span>
                    <Input
                      className={input}
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="0"
                      value={dish[k]}
                      aria-invalid={issue?.fields.includes(k)}
                      aria-describedby={
                        issue?.fields.includes(k) ? rowId + "error" : undefined
                      }
                      onChange={(e) => change({ [k]: e.target.value })}
                    />
                  </label>
                ))}
              </div>
              {issue && (
                <p role="status" className={error} id={rowId + "error"}>
                  {m[issue.message]}
                </p>
              )}
              <label className="flex min-h-10 items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="size-5 shrink-0"
                  checked={dish.oven}
                  onChange={(e) => change({ oven: e.target.checked })}
                />
                <span>
                  {m.oven}
                  <span className="sr-only"> {n}</span>
                </span>
              </label>
            </div>
          )
        })}
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            const i = next.current++
            setDishes([...dishes, blank(i)])
            focus(i)
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      {(groups || (time && empty)) && (
        <section className={panel + " bg-muted/25"}>
          <h2 className="font-semibold">{m.schedule}</h2>
          {groups ? (
            <Timeline {...{ lang, m, groups }} />
          ) : (
            <p className={hint}>{m.empty}</p>
          )}
        </section>
      )}
    </div>
  )
}
