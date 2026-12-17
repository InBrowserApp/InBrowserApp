import { useState, useRef, useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Download, Plus, Pencil, Trash2, Undo2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useHabits } from "./use-habits"
import { historyText, dayMs } from "./core/history"
import { Calendar } from "./calendar"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function HabitTracker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const { habits, today, warning, undo, update } = useHabits()
  const [index, select] = useState(0)
  const [draft, setDraft] = useState("")
  const [editing, setEditing] = useState(false)
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const selected = habits[index]
  const name = draft.trim()
  const error =
    name.length > 100 || (!!name && !editing && habits.length >= 50)
      ? m.limit
      : habits.some((h, i) => h.name === name && (!editing || i !== index))
        ? m.duplicate
        : null
  const canSubmit = !!name && !error && today !== undefined
  function finish() {
    setEditing(false)
    setDraft("")
    input.current?.focus()
  }
  function toggle(i: number, day: number) {
    const habit = habits[i]!
    const days = habit.days.includes(day)
      ? habit.days.filter((d) => d !== day)
      : [...habit.days, day].sort((a, b) => a - b)
    update(habits.map((h, j) => (i === j ? { ...h, days } : h)))
    select(i)
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <form
          className="flex min-w-0 flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (!canSubmit) return
            if (editing && name === selected?.name) return finish()
            if (editing)
              update(habits.map((h, i) => (index === i ? { ...h, name } : h)))
            else {
              update([...habits, { name, days: [] }])
              select(habits.length)
            }
            finish()
          }}
        >
          <label className="grid min-w-0 basis-full gap-2 font-medium">
            {editing ? m.edit : m.name}
            <Input
              className="h-11 font-normal md:text-base"
              dir="auto"
              ref={input}
              disabled={today === undefined}
              placeholder={m.example}
              value={draft}
              aria-invalid={!!error}
              aria-describedby={error ? id + "-error" : undefined}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (editing && e.key === "Escape" && !e.nativeEvent.isComposing)
                  finish()
              }}
            />
          </label>
          {error && (
            <p
              id={id + "-error"}
              role="alert"
              className="basis-full text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <Button
            type="submit"
            className="h-auto min-h-11 flex-1 whitespace-normal"
            disabled={!canSubmit}
          >
            {!editing && <Plus />}
            {editing ? m.save : m.add}
          </Button>
          {editing && (
            <Button
              variant="outline"
              type="button"
              className="h-auto min-h-11 whitespace-normal"
              onClick={finish}
            >
              {m.cancel}
            </Button>
          )}
        </form>
        {warning ? (
          <p role="alert" className="text-sm text-destructive">
            {m[warning]}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">{m.local}</p>
        )}
        {today !== undefined && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-1">
              <h2 className="font-medium">{m.today}</h2>
              <span className="text-sm text-muted-foreground">
                {new Date(today * dayMs).toLocaleDateString(lang, {
                  dateStyle: "medium",
                  timeZone: "UTC",
                  calendar: "gregory",
                })}
              </span>
            </div>
            {habits.length ? (
              <ul className="grid max-h-72 gap-1 overflow-y-auto">
                {habits.map((h, i) => (
                  <li
                    key={i}
                    data-selected={i === index}
                    className="flex min-w-0 items-center rounded-lg border data-[selected=true]:bg-muted"
                  >
                    <label
                      htmlFor={id + i}
                      className="grid size-11 shrink-0 cursor-pointer place-items-center"
                    >
                      <Checkbox
                        id={id + i}
                        className="size-5 border-muted-foreground"
                        checked={h.days.includes(today)}
                        disabled={editing}
                        onCheckedChange={() => toggle(i, today)}
                        aria-label={h.name}
                      />
                    </label>
                    <button
                      type="button"
                      className="min-h-11 min-w-0 flex-1 cursor-pointer rounded-lg pe-2 text-start aria-pressed:font-semibold"
                      disabled={editing}
                      aria-pressed={index === i}
                      onClick={() => select(i)}
                    >
                      <bdi>{h.name}</bdi>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )}
            <div className="flex flex-wrap gap-2">
              {undo && (
                <Button
                  className="h-auto min-h-10 max-w-full whitespace-normal"
                  variant="outline"
                  disabled={editing}
                  onClick={() => {
                    update(undo)
                    select(0)
                  }}
                >
                  <Undo2 />
                  {m.undo}
                </Button>
              )}
              {!!habits.length && (
                <Button
                  className="h-auto min-h-10 max-w-full whitespace-normal"
                  variant="outline"
                  disabled={editing}
                  onClick={() =>
                    downloadBlob(
                      new Blob([historyText(habits)], {
                        type: "text/plain;charset=utf-8",
                      }),
                      "habits.txt"
                    )
                  }
                >
                  <Download />
                  {m.download}
                </Button>
              )}
            </div>
          </>
        )}
      </section>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex min-w-0 items-center gap-1">
          <h2 className="min-w-0 flex-1 font-medium">
            <bdi>{selected?.name ?? m.calendar}</bdi>
          </h2>
          {selected && (
            <>
              <Button
                variant="ghost"
                size="icon"
                aria-label={m.rename}
                title={m.rename}
                disabled={editing || !!name}
                onClick={() => {
                  setEditing(true)
                  setDraft(selected.name)
                  input.current?.focus()
                }}
              >
                <Pencil />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={m.remove}
                title={m.remove}
                disabled={editing}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.repeat) e.preventDefault()
                }}
                onClick={(event) => {
                  if (event.detail > 1) return
                  update(
                    habits.filter((_, i) => i !== index),
                    true
                  )
                  select(0)
                }}
              >
                <Trash2 />
              </Button>
            </>
          )}
        </div>
        {today !== undefined && (
          <Calendar
            key={selected?.name}
            lang={lang}
            m={m}
            today={today}
            days={selected?.days ?? []}
            toggle={
              selected && !editing ? (day) => toggle(index, day) : undefined
            }
          />
        )}
        {selected && <p className="text-sm text-muted-foreground">{m.hint}</p>}
      </section>
    </div>
  )
}
