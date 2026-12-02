import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Printer,
} from "@workspace/ui/icons"
import {
  practiceRows,
  tracingOptions,
  worksheets,
  type Paper,
} from "./core/worksheet"
import { HandwritingSheet } from "./sheet"

import type english from "./messages/en.json"

const sample = "你好\n重庆银行\n学习"
const traditionalSample = "你好\n重慶銀行\n學習"
const selectStyle =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

export default function ChineseHandwritingWorksheetGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof english
}) {
  const textId = useId()
  const example = lang === "zh-TW" ? traditionalSample : sample
  const [text, setText] = useState(example)
  const [edits, setEdits] = useState(new Map<number, string>())
  const [tracing, setTracing] = useState(2)
  const [paper, setPaper] = useState<Paper>("a4")
  const [showPinyin, setShowPinyin] = useState(true)
  const [page, setPage] = useState(0)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const rows = useMemo(() => practiceRows(text), [text])
  const readings = rows.map((row, index) => ({
    ...row,
    reading: edits.get(index) ?? row.reading,
  }))
  const sheets = worksheets(readings)
  const displayed = sheets[page]
  const number = new Intl.NumberFormat(lang)
  const sheetProps = {
    paper,
    showPinyin,
    tracing,
    title: m.printTitle,
    characterLang: lang === "zh-TW" ? "zh-Hant" : "zh-Hans",
  }

  function changeText(value: string) {
    setText(value)
    setEdits(new Map())
    setPage(0)
  }

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:items-start">
      <ToolPanelCard className="h-auto">
        <ToolPanelCardContent className="min-w-0 gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <label htmlFor={textId} className="text-sm font-medium">
                {m.text}
              </label>
              <Button
                type="button"
                variant="ghost"
                className="h-auto min-h-10 whitespace-normal"
                onClick={() => changeText(example)}
              >
                <FlaskConical aria-hidden="true" data-icon="inline-start" />
                {m.example}
              </Button>
            </div>
            <Textarea
              id={textId}
              dir="auto"
              rows={3}
              value={text}
              className="field-sizing-fixed min-h-24"
              onChange={(event) => changeText(event.currentTarget.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
              {m.tracing}
              <select
                value={tracing}
                className={selectStyle}
                onChange={(event) =>
                  setTracing(Number(event.currentTarget.value))
                }
              >
                {tracingOptions.map((count) => (
                  <option key={count} value={count}>
                    {number.format(count)}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
              {m.paper}
              <select
                value={paper}
                className={selectStyle}
                onChange={(event) =>
                  setPaper(event.currentTarget.value as Paper)
                }
              >
                <option value="a4">{m.a4}</option>
                <option value="letter">{m.letter}</option>
              </select>
            </label>
          </div>

          <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={showPinyin}
              className="size-4 accent-primary"
              onChange={(event) => setShowPinyin(event.currentTarget.checked)}
            />
            {m.showPinyin}
          </label>
          {showPinyin && readings.length > 0 && (
            <details className="rounded-lg border px-3 text-sm">
              <summary className="min-h-10 cursor-pointer py-2.5 font-medium">
                {m.editPinyin}
              </summary>
              <div className="grid grid-cols-2 gap-2 pb-3">
                {readings.map(({ character, reading }, index) => (
                  <div key={index} className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-base" aria-hidden="true">
                      {character}
                    </span>
                    <Input
                      aria-label={m.readingFor
                        .replace("{character}", character)
                        .replace("{row}", number.format(index + 1))}
                      dir="ltr"
                      lang="zh-Latn"
                      value={reading}
                      className="h-10"
                      onChange={(event) => {
                        const value = event.currentTarget.value
                        setEdits((current) =>
                          new Map(current).set(index, value)
                        )
                      }}
                    />
                  </div>
                ))}
              </div>
            </details>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>

      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-semibold">{m.preview}</h2>
          <Button
            type="button"
            className="h-auto min-h-11 whitespace-normal"
            disabled={!mounted || !displayed}
            onClick={() => window.print()}
          >
            <Printer aria-hidden="true" data-icon="inline-start" />
            {m.print}
          </Button>
        </div>
        {sheets.length > 1 && (
          <div className="flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={m.previous}
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
            </Button>
            <p
              role="status"
              className="text-center text-sm text-muted-foreground"
            >
              {m.sheetPage
                .replace("{page}", number.format(page + 1))
                .replace("{total}", number.format(sheets.length))}
            </p>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={m.next}
              disabled={page === sheets.length - 1}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
            </Button>
          </div>
        )}
        {displayed ? (
          <div className="mx-auto w-full max-w-[34rem] overflow-hidden rounded-sm border border-black/10 shadow-sm dark:border-white/15">
            <HandwritingSheet {...sheetProps} rows={displayed} />
          </div>
        ) : (
          <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
            {m.empty}
          </p>
        )}
      </section>

      {mounted &&
        sheets.length > 0 &&
        createPortal(
          <div className="hanzi-print">
            {sheets.map((rows, index) => (
              <HandwritingSheet {...sheetProps} rows={rows} key={index} />
            ))}
          </div>,
          document.body
        )}
    </div>
  )
}
