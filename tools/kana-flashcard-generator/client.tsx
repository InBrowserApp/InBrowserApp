import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, Printer } from "@workspace/ui/icons"
import {
  basicRows,
  cardsFor,
  cardSheets,
  inScript,
  type KanaScript,
  type KanaSet,
  type Paper,
} from "./core/cards"
import { CardSheet } from "./sheet"

import type english from "./messages/en.json"

const scripts = ["hiragana", "katakana"] as const
const selectStyle =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

export default function KanaFlashcardGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof english
}) {
  const scriptName = useId()
  const [script, setScript] = useState<KanaScript>("hiragana")
  const [selection, setSelection] = useState<KanaSet>("basic")
  const [showRomaji, setShowRomaji] = useState(true)
  const [paper, setPaper] = useState<Paper>("a4")
  const [page, setPage] = useState(0)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const sheets = useMemo(
    () => cardSheets(cardsFor(selection, script)),
    [selection, script]
  )
  const number = new Intl.NumberFormat(lang)

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:items-start">
      <ToolPanelCard className="h-auto">
        <ToolPanelCardContent className="min-w-0 gap-4">
          <fieldset className="min-w-0">
            <legend className="pb-1.5 text-sm font-medium">{m.script}</legend>
            <div className="grid grid-cols-2 gap-2">
              {scripts.map((value) => (
                <label key={value} className="block min-w-0 cursor-pointer">
                  <input
                    type="radio"
                    name={scriptName}
                    value={value}
                    checked={script === value}
                    className="peer sr-only"
                    onChange={() => setScript(value)}
                  />
                  <span className="flex min-h-11 items-center justify-center rounded-lg border px-2 py-1 text-center text-sm font-medium peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 peer-not-checked:hover:bg-muted">
                    {m[value]}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.include}
            <select
              value={selection}
              className={selectStyle}
              onChange={(event) => {
                setSelection(event.currentTarget.value as KanaSet)
                setPage(0)
              }}
            >
              <option value="basic">{m.basic}</option>
              <option value="voiced">{m.voiced}</option>
              <option value="combined">{m.combined}</option>
              <option value="all">{m.all}</option>
              <optgroup label={m.basicRows}>
                {Object.entries(basicRows).map(([row, kana]) => (
                  <option key={row} value={row} lang="ja">
                    {inScript(kana, script)}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
          <div className="grid items-end gap-3 sm:grid-cols-2">
            <label className="grid min-w-0 gap-1.5 text-sm font-medium">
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
            <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={showRomaji}
                className="size-4 accent-primary"
                onChange={(event) => setShowRomaji(event.currentTarget.checked)}
              />
              {m.showRomaji}
            </label>
          </div>
        </ToolPanelCardContent>
      </ToolPanelCard>

      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-semibold">{m.preview}</h2>
          <Button
            type="button"
            className="h-auto min-h-11 whitespace-normal"
            disabled={!mounted}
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
        <div className="mx-auto w-full max-w-[34rem] overflow-hidden rounded-sm border border-black/10 shadow-sm dark:border-white/15">
          <CardSheet
            cards={sheets[page]!}
            paper={paper}
            showRomaji={showRomaji}
          />
        </div>
      </section>

      {mounted &&
        createPortal(
          <div className="kana-print">
            {sheets.map((cards, index) => (
              <CardSheet
                key={index}
                cards={cards}
                paper={paper}
                showRomaji={showRomaji}
              />
            ))}
          </div>,
          document.body
        )}
    </div>
  )
}
