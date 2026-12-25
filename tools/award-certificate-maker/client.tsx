import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  BookOpen,
  Eraser,
} from "@workspace/ui/icons"
import { fields, prepare, visible, type Details } from "./core/awards"
import { Certificate, colors } from "./certificate"
import type english from "./messages/en.json"
import "./award.css"

export type Messages = typeof english
type Color = keyof typeof colors
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function AwardCertificateMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [names, setNames] = useState("")
  const [paper, setPaper] = useState("a4")
  const [color, setColor] = useState<Color>("navy")
  const [selected, setIndex] = useState(0)
  const [edits, setEdits] = useState<Partial<Details>>({})
  const example = {
    title: m.sampleTitle,
    reason: m.sampleReason,
    issuer: m.sampleIssuer,
  }
  const [loaded, setLoaded] = useState(false)
  const sample = !visible.test(names)
  const demo = sample || loaded
  const details: Details = {
    title: edits.title ?? m.sampleTitle,
    reason: edits.reason ?? (demo ? m.sampleReason : ""),
    issuer: edits.issuer ?? (demo ? m.sampleIssuer : ""),
  }
  const { title, reason, issuer } = details
  const result = useMemo(
    () =>
      ready
        ? prepare(sample ? m.sampleNames : names, { title, reason, issuer })
        : undefined,
    [ready, sample, names, title, reason, issuer, m.sampleNames]
  )
  const recipients = sample ? [] : (result?.recipients ?? [])
  const index = Math.min(selected, Math.max(0, recipients.length - 1))
  const error =
    result?.error &&
    m[result.error].replace("{line}", result.line?.toLocaleString(lang) ?? "")
  const namesError = !result?.field && error
  function edit(value: string, exampleLoaded: boolean) {
    setLoaded(exampleLoaded)
    setNames(value)
    setIndex(0)
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-5 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]"
    >
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="text-sm font-medium">
            {m.names}
          </label>
          <Button
            className="h-auto min-h-9 max-w-full whitespace-normal"
            size="sm"
            variant="ghost"
            onClick={() => edit(sample ? m.sampleNames : "", sample)}
          >
            {sample ? <BookOpen /> : <Eraser />}
            {sample ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          id={id}
          dir="auto"
          autoComplete="off"
          spellCheck={false}
          placeholder={m.sampleNames}
          className="field-sizing-fixed min-h-28 resize-y [unicode-bidi:plaintext] md:text-base"
          value={names}
          onChange={(e) =>
            edit(
              e.target.value,
              loaded && e.target.value.trim() === m.sampleNames
            )
          }
          aria-invalid={!!namesError}
          aria-describedby={id + "hint"}
        />
        <div id={id + "hint"} className="text-sm text-muted-foreground">
          {namesError && (
            <p role="alert" className="mb-1 text-destructive">
              {namesError}
            </p>
          )}
          {m.hint}
        </div>
        {fields.map((field) => (
          <div key={field} className="grid gap-1.5">
            <label className="text-sm font-medium" htmlFor={id + field}>
              {m[field]}
            </label>
            <Input
              id={id + field}
              dir="auto"
              className="h-11"
              placeholder={example[field]}
              value={
                sample && field !== "title"
                  ? (edits[field] ?? "")
                  : details[field]
              }
              onChange={(e) => setEdits({ ...edits, [field]: e.target.value })}
              aria-invalid={result?.field === field}
              aria-describedby={
                result?.field === field ? id + "err" : undefined
              }
            />
            {result?.field === field && (
              <p
                className="text-sm text-destructive"
                role="alert"
                id={id + "err"}
              >
                {error}
              </p>
            )}
          </div>
        ))}
        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <label className="flex min-w-0 flex-[2_1_12rem] flex-col justify-between gap-1.5">
            {m.color}
            <select
              className={selectClass}
              value={color}
              onChange={(e) => setColor(e.target.value as Color)}
            >
              {(Object.keys(colors) as Color[]).map((key) => (
                <option key={key} value={key}>
                  {m[key]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-w-0 flex-[1_1_7rem] flex-col justify-between gap-1.5">
            {m.paper}
            <select
              className={selectClass}
              value={paper}
              onChange={(e) => setPaper(e.target.value)}
            >
              <option value="a4">A4</option>
              <option value="letter">US Letter</option>
            </select>
          </label>
        </div>
      </div>
      <div className="grid min-w-0 gap-3">
        <div className="flex min-h-11 items-center justify-between gap-2">
          <p className="text-sm font-medium" aria-live="polite">
            {recipients.length
              ? m.count
                  .replace("{index}", (index + 1).toLocaleString(lang))
                  .replace("{total}", recipients.length.toLocaleString(lang))
              : !error && m.sample}
          </p>
          {recipients.length > 1 && (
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
                disabled={index === recipients.length - 1}
                onClick={() => setIndex(index + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          )}
        </div>
        <div className="aspect-1200/820 overflow-hidden rounded-md border">
          {result?.recipients?.[index] ? (
            <Certificate
              details={details}
              sizes={result.sizes}
              recipient={result.recipients[index]!}
              color={colors[color]}
            />
          ) : (
            <div
              aria-hidden="true"
              className="grid h-full place-items-center bg-muted/40 p-4 text-center text-sm text-muted-foreground"
            >
              {error}
            </div>
          )}
        </div>
        <Button
          className={action}
          disabled={!recipients.length}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.instructions}</p>
      </div>
      {result?.sizes &&
        recipients.length > 0 &&
        createPortal(
          <div className="award-print" data-paper={paper} aria-hidden="true">
            {recipients.map((recipient, i) => (
              <div key={i} className="award-sheet">
                <Certificate
                  details={details}
                  sizes={result.sizes}
                  recipient={recipient}
                  color={colors[color]}
                />
              </div>
            ))}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
