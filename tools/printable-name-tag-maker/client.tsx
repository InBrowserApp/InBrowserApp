import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import { readTags } from "./core/tags"
import type english from "./messages/en.json"
import "./tags.css"

export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function PrintableNameTagMaker({
  messages: m,
}: {
  messages: Messages
}) {
  const [text, setText] = useState("")
  const [title, setTitle] = useState("")
  const [paper, setPaper] = useState("a4")
  const [extra, setExtra] = useState(0)
  const [page, setPage] = useState(0)
  const [ready, setReady] = useState(false)
  const id = useId()
  useEffect(() => setReady(true), [])
  const event = title.trim().replace(/\t+/g, " ")
  const result = useMemo(
    () => (ready ? readTags(text, event) : undefined),
    [ready, text, event]
  )
  const tags = result?.tags
  const perSheet = paper === "a4" ? 8 : 6
  const count = tags?.length ? tags.length + extra : perSheet
  const pages = Math.ceil(count / perSheet)
  const index = Math.min(page, pages - 1)
  const error =
    result?.error && m[result.error].replace("{line}", String(result.line))
  const eventError = result?.error === "eventLong"

  const alert = error && (
    <p id={id + "-error"} role="alert" className="text-destructive">
      {error}
    </p>
  )

  function edit(value: string) {
    setText(value)
    if (!value.trim()) {
      setPage(0)
      setExtra(0)
    }
  }

  function sheet(i: number) {
    return (
      <div className="nt-sheet" dir="ltr" data-paper={paper}>
        {Array.from(
          { length: Math.min(perSheet, count - i * perSheet) },
          (_, j) => {
            const tag = tags?.[i * perSheet + j]
            return (
              <div key={j} className="nt-tag">
                <bdi style={{ fontSize: result?.eventSize + "cqw" }}>
                  {event}
                </bdi>
                <div>
                  {tag ? (
                    <>
                      <bdi style={{ fontSize: tag.nameSize + "cqw" }}>
                        {tag.name}
                      </bdi>
                      <bdi
                        style={{
                          fontWeight: 400,
                          fontSize: tag.organizationSize + "cqw",
                        }}
                      >
                        {tag.organization}
                      </bdi>
                    </>
                  ) : (
                    <span />
                  )}
                </div>
                <bdi style={{ fontSize: (tag?.roleSize ?? 5) + "cqw" }}>
                  {tag?.role}
                </bdi>
              </div>
            )
          }
        )}
      </div>
    )
  }

  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-[1.12fr_1fr]"
    >
      <div className="grid min-w-0 gap-3 text-sm font-medium">
        <label htmlFor={id + "-event"}>{m.event}</label>
        <Input
          dir="auto"
          id={id + "-event"}
          className="h-11 text-base md:text-base"
          value={title}
          placeholder={m.eventExample}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={eventError}
          aria-describedby={eventError ? id + "-error" : undefined}
        />
        {eventError && alert}
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={id}>{m.list}</label>
          <Button
            variant="outline"
            type="button"
            className={action}
            onClick={() => edit(text ? "" : m.sample)}
          >
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          value={text}
          onChange={(e) => edit(e.target.value)}
          dir="auto"
          spellCheck={false}
          placeholder={m.sample}
          className="field-sizing-fixed min-h-36 resize-y text-base font-normal [unicode-bidi:plaintext] md:min-h-52 md:text-base"
          aria-invalid={!!error && !eventError}
          aria-describedby={
            error && !eventError ? id + "-error " + id + "-hint" : id + "-hint"
          }
        />
        {!eventError && alert}
        <p id={id + "-hint"} className="font-normal text-muted-foreground">
          {m.hint}
        </p>
        <div className="flex flex-wrap gap-3 [&_label]:flex [&_label]:min-w-0 [&_label]:flex-col [&_label]:justify-between [&_label]:gap-1.5">
          <label className="flex-[2_1_12rem]">
            {m.paper}
            <select
              dir="ltr"
              className={select}
              value={paper}
              onChange={(e) => {
                setPaper(e.target.value)
                setPage(0)
              }}
            >
              <option value="a4">{m.a4}</option>
              <option value="letter">{m.letter}</option>
            </select>
          </label>
          {!!tags?.length && (
            <label className="flex-[1_1_8rem]">
              {m.blanks}
              <select
                className={select}
                value={extra}
                onChange={(e) => setExtra(Number(e.target.value))}
              >
                {Array.from({ length: 9 }, (_, i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </label>
          )}
        </div>
        {tags && !tags.length && (
          <p className="font-normal text-muted-foreground">{m.empty}</p>
        )}
        <Button
          type="button"
          className={action}
          disabled={!tags}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="font-normal text-muted-foreground">{m.instructions}</p>
      </div>
      <div className="grid min-w-0 gap-3">
        <div className="flex min-h-11 items-center justify-between gap-2">
          <p className="text-sm font-medium" aria-live="polite">
            {tags &&
              m.count
                .replace("{index}", String(index + 1))
                .replace("{total}", String(pages))}
          </p>
          {pages > 1 && (
            <div className="flex gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={m.previous}
                disabled={!index}
                onClick={() => setPage(index - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={m.next}
                disabled={index === pages - 1}
                onClick={() => setPage(index + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          )}
        </div>
        {tags && (
          <div className="rounded-lg border bg-muted p-3">{sheet(index)}</div>
        )}
      </div>
      {tags &&
        createPortal(
          <div className="nt-print" aria-hidden="true" data-paper={paper}>
            {Array.from({ length: pages }, (_, i) => (
              <div key={i}>{sheet(i)}</div>
            ))}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
