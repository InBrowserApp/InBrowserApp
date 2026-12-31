import { useEffect, useRef, useState, useId } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Printer, Undo2 } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./tree.css"
export type Messages = typeof english
const blank = Array.from({ length: 15 }, () => ({ name: "", detail: "" }))
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const label = "grid min-w-0 gap-2 text-sm font-medium"
const select =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const tooLong = { name: /^.{25}/su, detail: /^.{13}/su }
function entry(person: (typeof blank)[number]) {
  const name = person.name.trim()
  const detail = person.detail.trim()
  const nameError = tooLong.name.test(name)
  const detailError = tooLong.detail.test(detail)
  return {
    name: nameError ? "" : name,
    detail: detailError ? "" : detail,
    nameError,
    detailError,
  }
}
export default function FamilyTree({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const [generations, setGenerations] = useState(4)
  const [people, setPeople] = useState(blank)
  const [previous, setPrevious] = useState<typeof blank>()
  const [selected, setSelected] = useState(0)
  const name = useRef<HTMLInputElement>(null)
  const detail = useRef<HTMLInputElement>(null)
  const id = useId()
  const active = people[selected]!
  const visible = people.slice(0, 2 ** generations - 1).map(entry)
  const error = visible.findIndex((p) => p.nameError || p.detailError)
  const empty = people.every((p) => !p.name.trim() && !p.detail.trim())
  const num = new Intl.NumberFormat(lang).format
  function position(i: number) {
    return (
      num(i + 1) +
      " · " +
      (i === 0 ? m.root : m.parent.replace("{n}", num(Math.floor((i + 1) / 2))))
    )
  }
  function choose(i: number, field = name) {
    setSelected(i)
    field.current?.focus()
  }
  function chart(print: boolean) {
    return (
      <div className="ancestry-tree" data-generations={generations}>
        {Array.from({ length: generations }, (_, g) => {
          const count = 2 ** g
          return (
            <div key={g} className="ancestry-column">
              {visible.slice(count - 1, 2 * count - 1).map((person, j) => {
                const i = count - 1 + j
                const bad = person.nameError || person.detailError
                const body = (
                  <>
                    <span>{num(i + 1)}</span>
                    <bdi>{person.name}</bdi>
                    <bdi>{person.detail}</bdi>
                  </>
                )
                return (
                  <div key={i} className="ancestry-slot">
                    {print ? (
                      <div className="ancestry-box">{body}</div>
                    ) : (
                      <button
                        type="button"
                        className="ancestry-box"
                        aria-label={[position(i), person.name, person.detail]
                          .filter(Boolean)
                          .join(" · ")}
                        aria-pressed={selected === i}
                        data-invalid={bad}
                        aria-describedby={bad ? id : undefined}
                        onClick={() => choose(i)}
                      >
                        {body}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex flex-wrap items-end gap-3">
        <label className={label + " flex-[2_1_14rem]"}>
          {m.generations}
          <select
            className={select}
            value={generations}
            onChange={(e) => {
              const next = Number(e.target.value)
              setGenerations(next)
              if (selected >= 2 ** next - 1) setSelected(0)
            }}
          >
            <option value="3">{m.three}</option>
            <option value="4">{m.four}</option>
          </select>
        </label>
        <label className={label + " flex-[1_1_9rem]"}>
          {m.paper}
          <select
            className={select}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        {previous && (
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setPeople(previous)
              setPrevious(undefined)
            }}
          >
            <Undo2 />
            {m.undo}
          </Button>
        )}
        <Button
          className={action}
          variant="outline"
          onClick={() => {
            setPrevious(empty ? undefined : people)
            setPeople(
              empty
                ? [
                    { name: m.sampleA, detail: "1984" },
                    { name: m.sampleB, detail: "1957" },
                    { name: m.sampleC, detail: "1959" },
                    ...blank.slice(3),
                  ]
                : blank
            )
            choose(0)
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
        <Button
          className={action}
          disabled={error >= 0}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      <div className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-3 sm:items-end">
        <label className={label}>
          {m.person}
          <select
            className={select}
            value={selected}
            onChange={(e) => setSelected(Number(e.target.value))}
          >
            {visible.map((_, i) => (
              <option key={i} value={i}>
                {position(i)}
              </option>
            ))}
          </select>
        </label>
        {(["name", "detail"] as const).map((key) => {
          const bad = visible[selected]![`${key}Error`]
          return (
            <label key={key} className={label}>
              {m[key]}
              <Input
                ref={key === "name" ? name : detail}
                className="h-11 min-w-0 md:text-base"
                autoComplete="off"
                dir="auto"
                aria-invalid={bad}
                aria-describedby={bad ? id : undefined}
                value={active[key]}
                onChange={(e) => {
                  setPrevious(undefined)
                  setPeople(
                    people.map((p, i) =>
                      i === selected ? { ...p, [key]: e.target.value } : p
                    )
                  )
                }}
              />
            </label>
          )
        })}
        {error >= 0 && (
          <div role="alert" className="text-sm text-destructive sm:col-span-3">
            <button
              type="button"
              className="cursor-pointer underline"
              onClick={() =>
                choose(error, visible[error]!.nameError ? name : detail)
              }
            >
              {position(error)}
            </button>{" "}
            · <span id={id}>{m.limits}</span>
          </div>
        )}
      </div>
      {chart(false)}
      {ready &&
        createPortal(
          <div className="ancestry-print" data-paper={paper}>
            {error >= 0 ? (
              m.limits
            ) : (
              <>
                <h1>{m.title}</h1>
                {chart(true)}
              </>
            )}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
