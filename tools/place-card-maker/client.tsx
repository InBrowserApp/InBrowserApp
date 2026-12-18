import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import { readCards, styles, type Card, type Design } from "./core/place"
import type english from "./messages/en.json"
import "./place.css"

export type Messages = typeof english
function Face({ card, design }: { card: Card; design: Design }) {
  return (
    <div className="place-face" style={{ color: styles[design].color }}>
      {design === "botanical" && (
        <svg aria-hidden="true" viewBox="0 0 120 22" fill="currentColor">
          <path
            d="M10 16 Q60 6 110 16 M60 11 V5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {[0, 1].map((side) => (
            <g
              key={side}
              transform={side ? "translate(120) scale(-1 1)" : undefined}
            >
              <path d="M51 11Q42 10 38 1Q48 1 51 11M41 12Q36 21 26 20Q32 12 41 12M32 12Q23 13 18 5Q27 4 32 12M19 14Q11 21 2 19Q9 13 19 14" />
            </g>
          ))}
          <path d="M60 9Q55 4 60 0Q65 4 60 9" />
        </svg>
      )}
      <bdi
        dir="auto"
        style={{
          fontFamily: styles[design].font,
          fontSize: card.nameSize + "cqw",
        }}
      >
        {card.name}
      </bdi>
      {card.detail && (
        <bdi dir="auto" style={{ fontSize: card.detailSize + "cqw" }}>
          {card.detail}
        </bdi>
      )}
      {design === "classic" && <span />}
    </div>
  )
}
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function PlaceCardMaker({
  messages: m,
}: {
  messages: Messages
}) {
  const [text, setText] = useState("")
  const [paper, setPaper] = useState("a4")
  const [design, setDesign] = useState<Design>("classic")
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState(false)
  const id = useId()
  useEffect(() => setReady(true), [])
  const result = useMemo(
    () => (ready ? readCards(text, design) : undefined),
    [ready, text, design]
  )
  const cards = result?.cards ?? []
  const error =
    result?.error && m[result.error].replace("{line}", String(result.line))
  const [name, detail] = m.sample
    .split("\n")[0]!
    .split("|")
    .map((s) => s.trim())
  const sample = { name: name!, detail: detail!, nameSize: 9, detailSize: 5 }
  function edit(value: string) {
    setText(value)
    setIndex(0)
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {m.list}
        </label>
        <Textarea
          id={id}
          value={text}
          onChange={(e) => edit(e.target.value)}
          spellCheck={false}
          placeholder={m.sample}
          dir="auto"
          className="field-sizing-fixed min-h-36 resize-y text-base [unicode-bidi:plaintext] md:min-h-52 md:text-base"
          aria-invalid={!!error}
          aria-describedby={id + "-hint"}
        />
        <div id={id + "-hint"} className="text-sm text-muted-foreground">
          {error && (
            <p role="alert" className="mb-1 text-destructive">
              {error}
            </p>
          )}
          {m.hint}
        </div>
        <div className="flex flex-wrap gap-2">
          {text ? (
            <Button
              type="button"
              variant="outline"
              className={action}
              onClick={() => edit("")}
            >
              {m.clear}
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              className={action}
              onClick={() => edit(m.sample)}
            >
              {m.example}
            </Button>
          )}
        </div>
        <div className="flex flex-wrap gap-3 [&_label]:flex [&_label]:min-w-0 [&_label]:flex-col [&_label]:justify-between [&_label]:gap-1.5 [&_label]:text-sm [&_label]:font-medium [&_label:first-child]:flex-[2_1_12rem] [&_label:last-child]:flex-[1_1_7rem] [&_select]:h-11 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-2 [&_select]:text-base [&_select]:font-normal dark:[&_select]:scheme-dark">
          <label>
            {m.design}
            <select
              value={design}
              onChange={(e) => setDesign(e.target.value as Design)}
            >
              {(Object.keys(styles) as Design[]).map((key) => (
                <option key={key} value={key}>
                  {m[key]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {m.paper}
            <select value={paper} onChange={(e) => setPaper(e.target.value)}>
              <option value="a4">A4</option>
              <option value="letter">US Letter</option>
            </select>
          </label>
        </div>
      </div>
      <div className="grid min-w-0 gap-3">
        <div className="flex min-h-11 items-center justify-between gap-2">
          <p className="text-sm font-medium" aria-live="polite">
            {cards.length
              ? m.count
                  .replace("{index}", String(index + 1))
                  .replace("{total}", String(cards.length))
              : m.sampleLabel}
          </p>
          {cards.length > 1 && (
            <div className="flex gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={m.previous}
                disabled={!index}
                onClick={() => setIndex(index - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={m.next}
                disabled={index === cards.length - 1}
                onClick={() => setIndex(index + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          )}
        </div>
        <div
          className="rounded-lg border bg-muted p-3 sm:p-5"
          role="group"
          aria-label={m.preview}
        >
          <Face card={cards[index] ?? sample} design={design} />
        </div>
        {cards.length > 0 && (
          <p className="text-sm">
            {m.sheets.replace("{count}", String(Math.ceil(cards.length / 6)))}
          </p>
        )}
        <Button
          type="button"
          className={action}
          disabled={!cards.length}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.instructions}</p>
      </div>
      {ready &&
        createPortal(
          <div className="place-print" data-paper={paper} aria-hidden="true">
            {Array.from({ length: Math.ceil(cards.length / 6) }, (_, i) => (
              <div className="place-sheet" key={i} dir="ltr">
                {cards.slice(i * 6, i * 6 + 6).map((card, j) => (
                  <div className="place-pair" key={j}>
                    <Face card={card} design={design} />
                    <Face card={card} design={design} />
                  </div>
                ))}
              </div>
            ))}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
