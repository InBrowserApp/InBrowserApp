import { useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const blank = Array<string>(22).fill("")

// Only strip + before a checkbox so phone numbers like +44 123 survive.
const itemPrefix =
  /^(?:(?:[-*+•]\s+)?(?:\[[ xX]\](?:\s+|$)|[☐☑]\uFE0F?\s*)|[-*•]\s+)/u

function readItems(text: string) {
  if (text.length > 100_000) return null
  const items = text
    .split("\n")
    .map((line) => line.trim().replace(itemPrefix, ""))
    .filter(Boolean)
  if (items.length > 500) return null
  return items.length ? items : blank
}

export default function Checklist({ messages: m }: { messages: Messages }) {
  const [title, setTitle] = useState("")
  const [text, setText] = useState("")
  const [paper, setPaper] = useState("A4")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const input = useRef<HTMLTextAreaElement>(null)
  const hint = useId()
  const empty = !text && !title
  const items = readItems(text)
  const sheet = items && (
    <div className="checklist-paper">
      <h2 dir="auto" aria-hidden={!title.trim()}>
        {title.trim()}
      </h2>
      <ul aria-label={items === blank ? m.blank : m.items}>
        {items.map((item, i) => (
          <li key={i}>
            <bdi>{item}</bdi>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-6 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <div className="grid min-w-0 gap-4">
        <label className="grid gap-2 text-sm font-medium">
          {m.title}
          <Input
            dir="auto"
            className="h-11 font-normal md:text-base"
            maxLength={80}
            autoComplete="off"
            spellCheck={false}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <div className="grid gap-2">
          <label className="grid gap-2 text-sm font-medium">
            {m.items}
            <Textarea
              ref={input}
              dir="auto"
              className="field-sizing-fixed min-h-40 font-normal md:text-base"
              rows={7}
              spellCheck={false}
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-invalid={!items}
              aria-describedby={hint}
            />
          </label>
          <p
            id={hint}
            role={items ? undefined : "alert"}
            className={
              items
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {items ? m.hint : m.large}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className={action}
              disabled={!empty}
              onClick={() => {
                setText(m.sample)
                setTitle(m.sampleTitle)
                input.current?.focus()
              }}
            >
              {m.example}
            </Button>
            <Button
              variant="ghost"
              className={action}
              disabled={empty}
              onClick={() => {
                setText("")
                setTitle("")
                input.current?.focus()
              }}
            >
              {m.clear}
            </Button>
          </div>
        </div>
        <label className="grid gap-2 text-sm font-medium">
          {m.paper}
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <Button
          className={action}
          disabled={!items}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </div>
      {sheet && (
        <div className="grid min-w-0 gap-2">
          <p className="text-sm font-medium">{m.preview}</p>
          <div
            className="max-h-[34rem] overflow-auto rounded-lg border p-5"
            role="region"
            aria-label={m.preview}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard scrolling for long checklists.
            tabIndex={0}
          >
            {sheet}
          </div>
        </div>
      )}
      {ready &&
        createPortal(
          <div className="checklist-print" data-size={paper}>
            {sheet ?? m.large}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
