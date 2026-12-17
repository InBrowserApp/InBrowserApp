import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  Check,
  Download,
  Eraser,
  RotateCcw,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseDeck, studyOrder, type Card } from "./core/deck"
import type english from "./messages/en.json"
export type Messages = typeof english
type Round = { cards: Card[]; index: number; revealed: boolean; missed: Card[] }

export default function FlashcardMaker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  const [text, setText] = useState("")
  const [cleared, setCleared] = useState("")
  const [shuffle, setShuffle] = useState(false)
  const [round, setRound] = useState<Round | null>(null)
  const [checked, setChecked] = useState(false)
  const editor = useRef<HTMLTextAreaElement>(null)
  const stage = useRef<HTMLHeadingElement>(null)
  const parsed = useMemo(() => parseDeck(text), [text])
  const deck = parsed.kind === "valid" ? parsed.cards : []
  const format = (n: number) => n.toLocaleString(lang)
  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (round) stage.current!.focus()
    else editor.current!.focus()
  }, [round])
  function begin(cards: Card[]) {
    if (!cards.length) {
      setChecked(true)
      editor.current!.focus()
      return
    }
    setRound({
      cards: studyOrder(cards, shuffle),
      index: 0,
      missed: [],
      revealed: false,
    })
  }
  function study(session: Round) {
    const { cards, index, missed, revealed } = session
    const card = cards[index]
    function mark(retry: boolean) {
      setRound({
        cards,
        index: index + 1,
        missed: retry ? [...missed, card!] : missed,
        revealed: false,
      })
    }
    return (
      <>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium tabular-nums">
            {card
              ? m.progress
                  .replace("{current}", format(index + 1))
                  .replace("{total}", format(cards.length))
              : m.complete}
          </span>
          <Button variant="ghost" onClick={() => setRound(null)}>
            {m.edit}
          </Button>
        </div>
        {card ? (
          <>
            <div className="grid min-h-60 content-center gap-6 text-center">
              <div>
                <p className="mb-2 text-sm text-muted-foreground">
                  {m.question}
                </p>
                <h2
                  dir="auto"
                  tabIndex={-1}
                  ref={revealed ? null : stage}
                  className="text-2xl font-semibold whitespace-pre-wrap outline-none"
                >
                  {card.question}
                </h2>
              </div>
              {revealed && (
                <div className="border-t pt-5">
                  <p className="mb-2 text-sm text-muted-foreground">
                    {m.answer}
                  </p>
                  <h2
                    dir="auto"
                    tabIndex={-1}
                    ref={stage}
                    className="text-xl font-medium whitespace-pre-wrap outline-none"
                  >
                    {card.answer}
                  </h2>
                </div>
              )}
            </div>
            {revealed ? (
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={() => mark(true)}>
                  <RotateCcw />
                  {m.again}
                </Button>
                <Button onClick={() => mark(false)}>
                  <Check />
                  {m.known}
                </Button>
              </div>
            ) : (
              <Button onClick={() => setRound({ ...session, revealed: true })}>
                {m.reveal}
              </Button>
            )}
          </>
        ) : (
          <>
            <h2
              ref={stage}
              tabIndex={-1}
              className="my-6 text-center text-3xl font-semibold outline-none"
            >
              {m.known}{" "}
              <bdi dir="ltr">
                {format(cards.length - missed.length)} / {format(cards.length)}
              </bdi>
            </h2>
            {missed.length > 0 && (
              <Button onClick={() => begin(missed)}>
                {m.retry} ({format(missed.length)})
              </Button>
            )}
            <Button
              variant={missed.length ? "outline" : "default"}
              onClick={() => begin(deck)}
            >
              {m.restart}
            </Button>
          </>
        )}
      </>
    )
  }
  const issue =
    parsed.kind === "limit"
      ? m.limit
      : checked && parsed.kind === "invalid"
        ? m.invalid.replace("{line}", format(parsed.line))
        : ""
  return (
    <div className="mx-auto grid w-full max-w-3xl min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-6 [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
      {round ? (
        study(round)
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id}>
              {m.deck}
            </label>
            <Button
              disabled={!ready}
              variant="ghost"
              onClick={() => {
                setChecked(false)
                setCleared(text)
                setText(text ? "" : cleared || m.sample)
                editor.current!.focus()
              }}
            >
              {text ? (
                <>
                  <Eraser />
                  {m.clear}
                </>
              ) : cleared ? (
                <>
                  <Undo2 />
                  {m.undo}
                </>
              ) : (
                <>
                  <BookOpen />
                  {m.example}
                </>
              )}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground" id={id + "hint"}>
            {m.hint}
          </p>
          <Textarea
            ref={editor}
            id={id}
            dir="auto"
            autoComplete="off"
            disabled={!ready}
            className="field-sizing-fixed min-h-44 leading-relaxed md:text-base"
            value={text}
            placeholder={m.sample}
            aria-invalid={!!issue}
            aria-describedby={id + "hint"}
            onChange={(e) => {
              setText(e.currentTarget.value)
              setChecked(false)
              setCleared("")
            }}
          />
          {issue && (
            <p role="alert" className="text-sm text-destructive">
              {issue}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label className="flex min-h-10 cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                disabled={!ready}
                className="size-4 accent-primary"
                checked={shuffle}
                onChange={(e) => setShuffle(e.target.checked)}
              />
              {m.shuffle}
            </label>
            {deck.length > 0 && (
              <span>
                {m.count} · {format(deck.length)}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              className="grow"
              disabled={!text.trim()}
              onClick={() => begin(deck)}
            >
              <BookOpen />
              {m.start}
            </Button>
            <Button
              variant="outline"
              className="max-sm:grow"
              disabled={!text.trim()}
              onClick={() =>
                downloadBlob(
                  new Blob([text], { type: "text/plain;charset=utf-8" }),
                  "flashcards.txt"
                )
              }
            >
              <Download />
              {m.download}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{m.notice}</p>
        </>
      )}
    </div>
  )
}
