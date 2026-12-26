import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import { parseCards, perSheet, type Card } from "./core/cards"
import type english from "./messages/en.json"
import "./cards.css"

export type Messages = typeof english
type Face = "front" | "back"

function Page({
  cards,
  index,
  face,
}: {
  cards: Card[]
  index: number
  face: Face
}) {
  return (
    <div className="study-page" dir="ltr" data-face={face}>
      {Array.from({ length: perSheet }, (_, slot) => {
        // Reflect slots across the long edge, including empty ones on a partial sheet.
        const position =
          face === "front" ? slot : slot % 2 === 0 ? slot + 1 : slot - 1
        const value = cards[index * perSheet + position]?.[face] ?? ""
        const length = Array.from(value).length
        return (
          <div key={slot} className="study-cell">
            <bdi
              dir="auto"
              style={{
                fontSize:
                  (length <= 16
                    ? 9
                    : length <= 40
                      ? 6
                      : length <= 70
                        ? 4.8
                        : 4) + "cqw",
              }}
            >
              {value}
            </bdi>
          </div>
        )
      })}
    </div>
  )
}
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function PrintableFlashcardMaker({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState("")
  const [paper, setPaper] = useState("a4")
  const [face, setFace] = useState<Face>("front")
  const [selected, setIndex] = useState(0)
  const result = useMemo(() => parseCards(text), [text])
  const cards = result.cards ?? []
  const sheets = Math.ceil(cards.length / perSheet)
  const index = sheets ? Math.min(selected, sheets - 1) : 0
  const error =
    result.error && m[result.error].replace("{line}", String(result.line))
  const preview = cards.length ? cards : parseCards(m.sample).cards!
  function edit(value: string) {
    setText(value)
    if (!value) {
      setIndex(0)
      setFace("front")
    }
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-3">
        <label className="text-sm font-medium" htmlFor={id}>
          {m.list}
        </label>
        <Textarea
          id={id}
          value={text}
          onChange={(e) => edit(e.target.value)}
          dir="auto"
          spellCheck={false}
          placeholder={m.sample}
          className="field-sizing-fixed min-h-40 resize-y text-base [unicode-bidi:plaintext] md:min-h-56 md:text-base"
          aria-invalid={!!error}
          aria-describedby={id + "Hint"}
        />
        <div id={id + "Hint"} className="text-sm text-muted-foreground">
          {error && (
            <p role="alert" className="mb-1 text-destructive">
              {error}
            </p>
          )}
          {m.hint}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            className={action}
            variant="outline"
            onClick={() => edit(text ? "" : m.sample)}
          >
            {text ? m.clear : m.example}
          </Button>
          <span role="status" className="text-sm tabular-nums">
            {m.cards} · {cards.length}
          </span>
        </div>
        <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
          {m.paper}
          <select
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
            className="h-11 rounded-lg border border-input bg-background px-3 text-base font-normal dark:[color-scheme:dark]"
          >
            <option value="a4">A4</option>
            <option value="letter">US Letter</option>
          </select>
        </label>
        <Button
          className={action}
          disabled={!cards.length}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.instructions}</p>
      </div>
      <div className="grid min-w-0 gap-3" role="group" aria-label={m.preview}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {(["front", "back"] as const).map((side) => (
              <Button
                key={side}
                variant={face === side ? "secondary" : "ghost"}
                aria-pressed={face === side}
                className={action}
                onClick={() => setFace(side)}
              >
                {m[side]}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm">
            {sheets > 1 && (
              <Button
                size="icon"
                variant="outline"
                aria-label={m.previous}
                disabled={!index}
                onClick={() => setIndex(index - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
            )}
            <span aria-live="polite">
              {sheets
                ? m.sheet
                    .replace("{index}", String(index + 1))
                    .replace("{total}", String(sheets))
                : m.sampleLabel}
            </span>
            {sheets > 1 && (
              <Button
                size="icon"
                variant="outline"
                aria-label={m.next}
                disabled={index + 1 >= sheets}
                onClick={() => setIndex(index + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            )}
          </div>
        </div>
        <div
          className="study-preview rounded-lg border bg-muted p-3"
          data-paper={paper}
        >
          <Page cards={preview} index={index} face={face} />
        </div>
        {face === "back" && (
          <p className="text-sm text-muted-foreground">{m.mirror}</p>
        )}
      </div>
      {ready &&
        sheets > 0 &&
        createPortal(
          <div className="study-print" data-paper={paper} aria-hidden="true">
            {Array.from({ length: sheets * 2 }, (_, page) => (
              <Page
                key={page}
                cards={cards}
                index={Math.floor(page / 2)}
                face={page % 2 ? "back" : "front"}
              />
            ))}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
