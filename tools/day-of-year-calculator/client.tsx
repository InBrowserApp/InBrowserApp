import { useEffect, useId, useState } from "react"
import {
  MAX_ISO_DATE,
  MIN_ISO_DATE,
  toLocalISODate,
} from "@workspace/calendar-date"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { fromCode, fromDate } from "./core/ordinal"
import type english from "./messages/en.json"

export type Messages = typeof english
type Entry = { date: string; badInput: boolean } | { code: string }

export default function DayOfYearCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [editingCode, setEditingCode] = useState(false)
  const [entry, setEntry] = useState<Entry>({ date: "", badInput: false })
  function today() {
    setEntry({ date: toLocalISODate(new Date()), badInput: false })
  }
  useEffect(today, [])
  const byDate = "date" in entry
  const parsed = byDate ? fromDate(entry.date) : fromCode(entry.code, lang)
  const result = parsed === "common" ? null : parsed
  const invalidDate = byDate && (entry.badInput || (!!entry.date && !result))
  const draft = byDate ? "" : entry.code.trim()
  const partial =
    editingCode && /^(?:\p{Nd}{1,4}|\p{Nd}{4}[-－]?\p{Nd}{0,2})$/u.test(draft)
  const codeError =
    draft && !partial && !result
      ? parsed === "common"
        ? m.common
        : m.invalidCode
      : null
  const display = result?.date.toLocaleDateString(lang, {
    dateStyle: "full",
    timeZone: "UTC",
    calendar: "gregory",
  })
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "date"}>{m.date}</Label>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Input
              type="date"
              min={MIN_ISO_DATE}
              max={MAX_ISO_DATE}
              dir="ltr"
              className="h-11 min-w-0 flex-1 basis-36 scheme-light md:text-base dark:scheme-dark"
              id={id + "date"}
              value={byDate ? entry.date : (result?.iso ?? "")}
              aria-invalid={invalidDate}
              aria-describedby={invalidDate ? id + "error" : undefined}
              onChange={(e) =>
                setEntry({
                  date: e.target.value,
                  badInput: e.target.validity.badInput,
                })
              }
            />
            <Button variant="outline" className="h-11" onClick={today}>
              {m.today}
            </Button>
          </div>
          {invalidDate && (
            <p
              id={id + "error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalidDate}
            </p>
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "code"}>{m.ordinal}</Label>
          <Input
            id={id + "code"}
            dir="ltr"
            autoComplete="off"
            inputMode="numeric"
            className="h-11 font-mono [unicode-bidi:bidi-override] md:text-base"
            value={byDate ? (result?.code ?? "") : entry.code}
            aria-invalid={!!codeError}
            onFocus={() => setEditingCode(true)}
            onBlur={() => setEditingCode(false)}
            aria-describedby={id + "hint"}
            onChange={(e) => setEntry({ code: e.target.value })}
          />
          <p
            id={id + "hint"}
            className={
              codeError
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            role={codeError ? "alert" : undefined}
          >
            {codeError ?? m.hint}
          </p>
        </div>
      </div>
      <section className="grid min-w-0 content-start gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <h2 className="font-medium">{m.day}</h2>
        <div className="grid gap-3 tabular-nums" role="status">
          {result ? (
            <>
              <div className="flex flex-wrap items-baseline gap-3">
                <bdi dir="ltr" className="text-3xl font-semibold">
                  {result.day.toLocaleString(lang)} /{" "}
                  {(result.day + result.left).toLocaleString(lang)}
                </bdi>
                <span>{display}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                <span className="text-sm">{m.left}</span>
                <strong>{result.left.toLocaleString(lang)}</strong>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <bdi dir="ltr" className="font-mono">
              {result.code}
            </bdi>
            <ToolCopyButton
              key={result.code}
              value={result.code}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          </div>
        )}
      </section>
    </div>
  )
}
