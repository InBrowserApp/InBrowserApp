import { useState, useRef } from "react"
import { createPortal } from "react-dom"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer, Plus, Undo2, Trash2 } from "@workspace/ui/icons"
import {
  checklist,
  initial,
  options,
  toggle,
  type Trip,
  type Messages,
  type Entry,
} from "./core/list"
import "./print.css"
import { useTrip } from "./use-trip"
export type { Messages } from "./core/list"

const action = "min-h-11 h-auto max-w-full whitespace-normal"
const box =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const tick = "size-5 shrink-0 accent-primary"

export default function PackingList({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const { trip, ready, warning, update, undo } = useTrip(lang)
  const [item, setItem] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const { days, wash, groups } = checklist(trip, m, lang)
  const entries = groups.flatMap((g) => g.items)
  const total = entries.length
  const checked = new Set(trip.done)
  const done = entries.filter((e) => checked.has(e.id)).length
  const progress = m.progress
    .replace("{done}", done.toLocaleString(lang))
    .replace("{total}", total.toLocaleString(lang))
  const copy = groups
    .map((g) =>
      [
        g.title,
        ...g.items.map(
          (e) => (checked.has(e.id) ? "- [x] " : "- [ ] ") + e.label
        ),
      ].join("\n")
    )
    .join("\n\n")
  function change(patch: Partial<Trip>) {
    const next = { ...trip, ...patch }
    const nextList = checklist(next, m, lang)
    if (nextList.days && nextList.wash) {
      const ids = new Set(
        nextList.groups.flatMap((g) => g.items.map((e) => e.id))
      )
      next.done = trip.done.filter((id) => ids.has(id))
    }
    update(next)
  }
  function remove(e: Entry) {
    const next = { ...trip, done: trip.done.filter((id) => id !== e.id) }
    if (e.id.startsWith("custom:"))
      next.personal = trip.personal.filter((v) => v !== e.label)
    else next.removed = [...trip.removed, e.id.split(":")[0]!]
    update(next, true)
  }
  const name = item.trim()
  const valid = !!days && !!wash
  const canAdd =
    valid &&
    /[^\s\p{Default_Ignorable_Code_Point}]/u.test(name) &&
    !trip.personal.includes(name)
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <div className={box}>
        <h2 className="font-medium">{m.trip}</h2>
        {(["days", "wash"] as const).map((k) => {
          const invalid = k === "days" ? !days : !!trip.wash.trim() && !wash
          return (
            <div key={k} className="grid gap-1">
              <label className="grid gap-2 text-sm font-medium">
                {m[k]}
                <Input
                  className="h-11 font-normal md:text-base"
                  inputMode="numeric"
                  dir="ltr"
                  autoComplete="off"
                  aria-invalid={invalid}
                  value={trip[k]}
                  onChange={(e) => change({ [k]: e.target.value })}
                />
              </label>
              {invalid && (
                <p role="alert" className="text-sm text-destructive">
                  {m.range}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <fieldset className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-1">
          <legend className="mb-2 text-sm font-medium">{m.options}</legend>
          {options.map((k) => (
            <label
              key={k}
              className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                className={tick}
                checked={trip.selected.includes(k)}
                onChange={() => change({ selected: toggle(trip.selected, k) })}
              />
              {m[k]}
            </label>
          ))}
        </fieldset>
        <form
          className="grid gap-2 border-t pt-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (!canAdd) return
            if (!update({ ...trip, personal: [...trip.personal, name] })) return
            setItem("")
            input.current?.focus()
          }}
        >
          <label className="grid gap-2 text-sm font-medium">
            {m.newItem}
            <Input
              className="h-11 font-normal md:text-base"
              ref={input}
              dir="auto"
              autoComplete="off"
              value={item}
              onChange={(e) => setItem(e.target.value)}
            />
          </label>
          <Button
            type="submit"
            variant="outline"
            className={action}
            disabled={!canAdd}
          >
            <Plus />
            {m.add}
          </Button>
        </form>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="ghost"
            className={action}
            disabled={trip === initial && !item}
            onClick={() => {
              if (trip !== initial) update(initial, true)
              setItem("")
            }}
          >
            {m.reset}
          </Button>
          {undo && (
            <Button
              variant="outline"
              className={action}
              onClick={() => update(undo)}
            >
              <Undo2 />
              {m.undo}
            </Button>
          )}
        </div>
        {warning && (
          <p role="alert" className="text-sm text-destructive">
            {m.storage}
          </p>
        )}
      </div>
      <div className={box}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.title}</h2>
          <span role="status" className="text-sm">
            {valid ? progress : "—"}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-primary"
            style={{ width: (done / (total || 1)) * 100 + "%" }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            className={action}
            disabled={!total}
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        {!total && (
          <p className="text-sm text-muted-foreground">
            {valid ? m.empty : m.range}
          </p>
        )}
        {groups.map((g) => (
          <section key={g.title}>
            <h3 className="mb-1 text-sm font-medium text-muted-foreground">
              {g.title}
            </h3>
            <ul>
              {g.items.map((e) => {
                const packed = checked.has(e.id)
                return (
                  <li key={e.id} className="flex items-center gap-2 border-t">
                    <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3 py-1">
                      <input
                        type="checkbox"
                        className={tick}
                        checked={packed}
                        onChange={() =>
                          update({ ...trip, done: toggle(trip.done, e.id) })
                        }
                      />
                      <bdi
                        className={
                          packed ? "text-muted-foreground line-through" : ""
                        }
                      >
                        {e.label}
                      </bdi>
                    </label>
                    <Button
                      variant="ghost"
                      className="size-10 shrink-0 text-muted-foreground"
                      aria-label={m.remove.replace("{item}", () => e.label)}
                      onClick={() => remove(e)}
                    >
                      <Trash2 />
                    </Button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
      {ready &&
        createPortal(
          <div className="travel-print">
            <h1>{m.title}</h1>
            {!total && <p>{valid ? m.empty : m.range}</p>}
            <div>
              {groups.map((g) => (
                <section key={g.title}>
                  <h2>{g.title}</h2>
                  <ul>
                    {g.items.map((e) => (
                      <li key={e.id}>
                        <span>{checked.has(e.id) ? "✓" : ""}</span>
                        <bdi>{e.label}</bdi>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>,
          document.body
        )}
    </fieldset>
  )
}
