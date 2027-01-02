import { useState, useId, useEffect } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const columns = [
  "item",
  "quantity",
  "model",
  "serial",
  "purchased",
  "price",
  "proof",
] as const
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
function Sheet({ room, m }: { room: string; m: Messages }) {
  return (
    <div className="inventory-sheet">
      <h2>{m.title}</h2>
      <div className="inventory-info">
        <div>
          {m.room}
          <bdi>{room}</bdi>
        </div>
        <div>
          {m.date}
          <span />
        </div>
      </div>
      <div
        className="inventory-scroll"
        role="region"
        aria-label={m.title}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <thead>
            <tr>
              {columns.map((key) => (
                <th scope="col" key={key}>
                  {m[key]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }, (_, i) => (
              <tr key={i}>
                {columns.map((key) => (
                  <td key={key} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
export default function HomeInventory({ messages: m }: { messages: Messages }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const [text, setText] = useState("")
  const [page, setPage] = useState(0)
  const id = useId()
  const rooms = text
    .replace(/\p{Bidi_Control}/gu, "")
    .split(/[\r\n\u0085\u2028\u2029]/u)
    .map((s) => s.trim())
    .filter((name) => /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(name))
  if (!rooms.length) rooms.push("")
  const invalid =
    rooms.length > 20 || rooms.some((name) => /^.{33}/su.test(name))
  const index = invalid ? 0 : Math.min(page, rooms.length - 1)
  return (
    <fieldset disabled={!ready} className="grid min-w-0 gap-5">
      <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-6">
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <label className="text-sm font-medium" htmlFor={id}>
              {m.rooms}
            </label>
            <Button
              size="sm"
              variant="ghost"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() => {
                setText(text ? "" : m.sample)
                setPage(0)
              }}
            >
              {text ? (
                <>
                  <Eraser />
                  {m.clear}
                </>
              ) : (
                <>
                  <BookOpen />
                  {m.example}
                </>
              )}
            </Button>
          </div>
          <Textarea
            id={id}
            dir="auto"
            className="field-sizing-fixed h-24 resize-y text-base"
            rows={3}
            autoComplete="off"
            spellCheck={false}
            aria-describedby={id + "hint"}
            aria-invalid={invalid}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <p
            id={id + "hint"}
            role={invalid ? "alert" : undefined}
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {invalid ? m.limit : m.hint}
          </p>
        </div>
        <div className="grid min-w-0 grid-cols-2 content-center items-end gap-3">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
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
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.preview}
            <select
              className={select}
              dir="ltr"
              disabled={invalid || rooms.length === 1}
              value={index}
              onChange={(e) => setPage(Number(e.target.value))}
            >
              {invalid ? (
                <option value="0">—</option>
              ) : (
                rooms.map((_, i) => (
                  <option key={i} value={i}>
                    {i + 1} / {rooms.length}
                  </option>
                ))
              )}
            </select>
          </label>
          <Button
            disabled={invalid}
            className="col-span-2 h-auto min-h-11 whitespace-normal"
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
        </div>
      </div>
      {!invalid && <Sheet room={rooms[index]!} m={m} />}
      {ready &&
        createPortal(
          <div className="inventory-print" data-size={paper}>
            {invalid
              ? m.limit
              : rooms.map((room, i) => <Sheet key={i} room={room} m={m} />)}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
