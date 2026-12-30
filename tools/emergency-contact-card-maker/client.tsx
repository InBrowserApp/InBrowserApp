import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { normalizeDigits } from "@workspace/ui/lib/file-size-input"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./card.css"

export type Messages = typeof english
const captions = {
  holder: "name",
  first: "call1",
  phone1: "phone",
  second: "call2",
  phone2: "phone",
  meeting: "meet",
} as const
type Field = keyof typeof captions
const fields = Object.keys(captions) as Field[]
const blank = {
  holder: "",
  first: "",
  phone1: "",
  second: "",
  phone2: "",
  meeting: "",
}
const phone = (field: Field) => field.startsWith("phone")

export default function EmergencyContactCardMaker({
  messages: m,
}: {
  messages: Messages
}) {
  // The example is a preview. Starting a real card discards all sample contacts.
  const [details, setDetails] = useState<typeof blank | null>(blank)
  const values = details ?? {
    holder: "Alex Lee",
    first: "Sam Lee",
    phone1: "+1 202 555 0142",
    second: "Jo Kim",
    phone2: "+1 202 555 0168",
    meeting: m.samplePlace,
  }
  const [paper, setPaper] = useState("A4")
  const [ready, setReady] = useState(false)
  const [overflow, setOverflow] = useState<string[]>([])
  const firstCard = useRef<HTMLDivElement>(null)
  const firstInput = useRef<HTMLInputElement>(null)
  const id = useId()
  const empty = fields.every((k) => !values[k].trim())
  // Keep large pastes editable without repeating them on the print sheet.
  const oversized = fields.filter((k) => values[k].length > 512)
  const errors = [...oversized, ...overflow]
  useEffect(() => setReady(true), [])
  useLayoutEffect(() => {
    const first = firstCard.current
    if (!first) return
    const lines = first.querySelectorAll<HTMLElement>("[data-line]")
    setOverflow(
      Array.from(lines)
        .filter(
          (line) =>
            line.firstElementChild!.getBoundingClientRect().width >
            line.getBoundingClientRect().width
        )
        .map((line) => line.dataset.line!)
    )
  }, [ready, details])
  const card = (
    <div className="ice-card">
      <strong>{m.title}</strong>
      {fields.map((k) => (
        <div key={k}>
          <span>{m[captions[k]]}</span>
          <div data-line={k}>
            <bdi dir={phone(k) ? "ltr" : "auto"}>
              {oversized.includes(k) ? "" : values[k].trim()}
            </bdi>
          </div>
        </div>
      ))}
    </div>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id + "holder"} className="text-sm font-medium">
            {m.holder}
          </label>
          <Button
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              setDetails(empty ? null : blank)
              firstInput.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.sample : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const error = errors.includes(k)
          return (
            <div key={k} className="grid min-w-0 gap-1.5">
              {k !== "holder" && (
                <label className="text-sm font-medium" htmlFor={id + k}>
                  {m[k]}
                </label>
              )}
              <Input
                id={id + k}
                ref={k === "holder" ? firstInput : undefined}
                className="h-11 md:text-base"
                autoComplete="off"
                inputMode={phone(k) ? "tel" : undefined}
                dir={phone(k) ? "ltr" : "auto"}
                value={details?.[k] ?? ""}
                placeholder={details ? undefined : values[k]}
                aria-invalid={error}
                aria-describedby={error ? id + k + "error" : undefined}
                onChange={(e) => {
                  const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
                  // Arabic-Indic digits can reorder space-separated groups even in LTR text.
                  setDetails({
                    ...(details ?? blank),
                    [k]: phone(k)
                      ? value.replace(/[٠-٩۰-۹]+/gu, normalizeDigits)
                      : value,
                  })
                }}
              />
              {error && (
                <p
                  role="alert"
                  id={id + k + "error"}
                  className="text-sm text-destructive"
                >
                  {m.long}
                </p>
              )}
            </div>
          )
        })}
      </div>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 md:sticky md:top-20">
        <h2 className="text-lg font-semibold">{m.preview}</h2>
        <div className="overflow-hidden rounded-sm shadow-sm">{card}</div>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.paper}
          <select
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          className="h-auto min-h-11 max-w-full whitespace-normal"
          disabled={!!errors.length}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </section>
      {ready &&
        createPortal(
          <div
            className="ice-print"
            data-paper={paper}
            data-invalid={!!errors.length}
            aria-hidden="true"
          >
            <div className="ice-sheet">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} ref={i === 0 ? firstCard : undefined}>
                  {card}
                </div>
              ))}
            </div>
            {errors.length > 0 && <p>{m.long}</p>}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
