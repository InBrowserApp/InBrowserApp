import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { LoaderCircle, Search } from "@workspace/ui/icons"
import type { PDFDocumentProxy } from "pdfjs-dist"
import type { KeywordMatch, Messages, SearchMark } from "./types"

export type KeywordQuery = { terms: string; matchCase: boolean }

export function KeywordPanel({
  pdf,
  messages: m,
  lang,
  exporting,
  searching,
  query,
  outdated,
  marks,
  progress,
  onQuery,
  onFound,
  onMarks,
  onPage,
  onView,
}: {
  pdf: PDFDocumentProxy
  messages: Messages
  lang: string
  exporting: boolean
  searching: number
  query: KeywordQuery
  outdated: boolean
  marks: SearchMark[] | undefined
  progress: (page: number) => void
  onQuery: (query: KeywordQuery) => void
  onFound: (marks: SearchMark[]) => void
  onMarks: (marks: SearchMark[] | undefined) => void
  onPage: (page: number) => void
  onView: (match: KeywordMatch) => void
}) {
  const input = useId()
  const run = useRef<AbortController>(null)
  const textarea = useRef<HTMLTextAreaElement>(null)
  const submit = useRef<HTMLButtonElement>(null)
  const { terms, matchCase } = query
  const [error, setError] = useState(false)
  const blocked = exporting || searching > 0
  const numbers = new Intl.NumberFormat(lang)
  const status =
    searching > 0
      ? m.finding
          .replace("{page}", numbers.format(searching))
          .replace("{total}", numbers.format(pdf.numPages))
      : outdated
        ? m.searchOutdated
        : marks?.length === 0 && !error
          ? m.noMatches
          : ""
  useEffect(() => () => run.current?.abort(), [])

  async function find() {
    if (blocked || run.current || !terms.trim()) return
    const controller = new AbortController()
    run.current = controller
    const { signal } = controller
    progress(1)
    setError(false)
    try {
      const { searchPdf } = await import("./search-pdf")
      const matches = await searchPdf(pdf, terms, matchCase, signal, progress)
      if (signal.aborted) return
      onFound(matches.map((match) => ({ ...match, included: true })))
      if (matches[0]) onPage(matches[0].page)
    } catch {
      if (!signal.aborted) setError(true)
    } finally {
      run.current = null
      if (!signal.aborted) progress(0)
    }
  }

  return (
    <section
      className="flex min-w-0 flex-col gap-3 border-b p-3 sm:gap-4 sm:p-4 lg:order-2 lg:border-s lg:border-b-0"
      aria-labelledby={`${input}-title`}
    >
      <h2
        id={`${input}-title`}
        className="flex items-center gap-2 text-base font-semibold"
      >
        <Search className="size-4 shrink-0" aria-hidden="true" />
        {m.findKeywords}
      </h2>
      <form
        className="space-y-2"
        onSubmit={(event) => {
          event.preventDefault()
          void find()
        }}
      >
        <label htmlFor={input} className="text-sm font-medium">
          {m.keywords}
        </label>
        <p id={`${input}-hint`} className="text-xs text-muted-foreground">
          {m.keywordHint}
        </p>
        <Textarea
          ref={textarea}
          id={input}
          dir="auto"
          rows={2}
          value={terms}
          disabled={blocked}
          aria-describedby={`${input}-hint ${input}-scope`}
          className="sm:min-h-20"
          onChange={(event) =>
            onQuery({ ...query, terms: event.currentTarget.value })
          }
        />
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <label className="flex min-h-11 min-w-0 flex-1 basis-[min-content] items-center gap-2 text-sm leading-tight">
            <input
              type="checkbox"
              checked={matchCase}
              disabled={blocked}
              className="size-4 shrink-0 accent-primary"
              onChange={(event) =>
                onQuery({ ...query, matchCase: event.currentTarget.checked })
              }
            />
            <span className="min-w-0 wrap-break-word">{m.matchCase}</span>
          </label>
          <Button
            ref={submit}
            type="submit"
            variant="secondary"
            className="min-h-11 max-w-full touch-manipulation whitespace-normal aria-disabled:opacity-60"
            disabled={!terms.trim()}
            aria-disabled={blocked || undefined}
          >
            {searching > 0 && (
              <LoaderCircle className="animate-spin" aria-hidden="true" />
            )}
            {m.findMatches}
          </Button>
        </div>
        <p
          id={`${input}-scope`}
          className="text-xs leading-relaxed text-muted-foreground"
        >
          {m.searchScope}
        </p>
      </form>
      <p
        role="status"
        className={status ? "text-sm text-muted-foreground" : "sr-only"}
      >
        {status}
      </p>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m.searchError}
        </p>
      )}
      {marks && (marks.length > 0 || outdated) && (
        <div className="min-w-0 space-y-2 border-t pt-2 sm:pt-3">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <h3
              id={`${input}-matches`}
              aria-live="polite"
              className="text-sm font-medium"
            >
              {m.matchCount.replace("{count}", numbers.format(marks.length))}
            </h3>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={blocked}
              className="min-h-10 max-w-full whitespace-normal max-sm:px-1.5"
              onClick={(event) => {
                onMarks(undefined)
                setError(false)
                if (terms.trim()) submit.current?.focus()
                else if (event.detail === 0) textarea.current?.focus()
              }}
            >
              {m.clearMatches}
            </Button>
          </div>
          {marks.length > 0 && (
            <ul
              aria-labelledby={`${input}-matches`}
              className="max-h-64 divide-y overflow-auto rounded-md border"
            >
              {marks.map((match, index) => (
                <li
                  key={index}
                  className="flex min-w-0 flex-wrap items-center gap-x-1 px-2"
                >
                  <label className="flex min-h-11 min-w-0 flex-1 basis-24 items-center gap-2 py-1.5 text-sm">
                    <input
                      type="checkbox"
                      checked={match.included}
                      disabled={blocked}
                      className="size-4 shrink-0 accent-primary"
                      onChange={(event) => {
                        const included = event.currentTarget.checked
                        onMarks(
                          marks.map((item, offset) =>
                            offset === index ? { ...item, included } : item
                          )
                        )
                      }}
                    />
                    <bdi className="min-w-0 wrap-anywhere">{match.text}</bdi>
                  </label>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={exporting}
                    className="min-h-11 max-w-full shrink-0 whitespace-normal"
                    aria-label={m.viewMatch
                      .replace("{page}", numbers.format(match.page))
                      .replace("{text}", match.text)}
                    onClick={() => onView(match)}
                  >
                    {m.matchPage.replace("{page}", numbers.format(match.page))}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
