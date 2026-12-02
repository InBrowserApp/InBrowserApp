import { useEffect, useId, useMemo, useRef, useState } from "react"

import { ToolPanelCard } from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Check, Clock3, Copy, Search, X } from "@workspace/ui/icons"

import { EmojiGrid } from "./components/emoji-grid"
import {
  EmojiCategories,
  SkinToneSelect,
  type Category,
} from "./components/picker-controls"
import {
  applySkinTone,
  findExactEmoji,
  searchEmoji,
  type CatalogEmoji,
  type EmojiChoice,
} from "./core/emoji"
import type EnglishMessages from "./messages/en.json"

const RECENTS_KEY = "inbrowser-emoji-picker-recents"
const RECENTS_LIMIT = 16

function readRecents(): string[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(RECENTS_KEY) ?? "[]"
    )
    return Array.isArray(stored)
      ? stored
          .filter((item): item is string => typeof item === "string")
          .slice(0, RECENTS_LIMIT)
      : []
  } catch {
    return []
  }
}

type Props = Readonly<{
  language: string
  catalog: readonly CatalogEmoji[]
  messages: typeof EnglishMessages
}>

function EmojiPicker({ language, catalog, messages }: Props) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Category>("smileys")
  const [tone, setTone] = useState(0)
  const [recents, setRecents] = useState<string[]>([])
  const [copyStatus, setCopyStatus] = useState<{
    glyph: string
    success: boolean
  } | null>(null)
  const resultsTitleId = useId()
  const keyboardHintId = useId()
  const searchInput = useRef<HTMLInputElement>(null)
  const buttons = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setRecents(readRecents())
  }, [])

  useEffect(() => {
    if (recents.length > 0) {
      try {
        localStorage.setItem(RECENTS_KEY, JSON.stringify(recents))
      } catch {
        // Recent copies still work for this session if storage is unavailable.
      }
    }
  }, [recents])

  const term = query.trim()
  const choices = useMemo(() => {
    if (term) {
      const exact = findExactEmoji(catalog, term)
      return exact
        ? [exact]
        : searchEmoji(catalog, term, language).map((entry) =>
            applySkinTone(entry, tone)
          )
    }

    if (category === "recent") {
      return recents.flatMap((glyph) => {
        const match = findExactEmoji(catalog, glyph)
        return match ? [match] : []
      })
    }

    return catalog
      .filter((entry) => entry.group === category)
      .map((entry) => applySkinTone(entry, tone))
  }, [catalog, category, language, recents, term, tone])

  async function copyEmoji({ glyph }: EmojiChoice) {
    try {
      await navigator.clipboard.writeText(glyph)
    } catch {
      setCopyStatus({ glyph, success: false })
      return
    }

    setCopyStatus({ glyph, success: true })
    setRecents((current) =>
      [glyph, ...current.filter((value) => value !== glyph)].slice(
        0,
        RECENTS_LIMIT
      )
    )
  }

  const emptyRecent = !term && category === "recent"
  const statusText = copyStatus
    ? copyStatus.success
      ? messages.copied.replace("{emoji}", () => copyStatus.glyph)
      : messages.copyFailed
    : messages.copyHint

  return (
    <ToolPanelCard className="overflow-hidden">
      <div className="flex items-center gap-2 border-b p-3 sm:gap-3 sm:p-4">
        <form
          role="search"
          className="relative min-w-0 flex-1"
          onSubmit={(event) => {
            event.preventDefault()
            buttons.current?.querySelector("button")?.focus()
          }}
        >
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            ref={searchInput}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={messages.search}
            aria-label={messages.search}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className="h-11 ps-9 pe-10 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={messages.clearSearch}
              title={messages.clearSearch}
              className="absolute end-1.5 top-1/2 -translate-y-1/2"
              onClick={() => {
                setQuery("")
                searchInput.current?.focus()
              }}
            >
              <X aria-hidden="true" />
            </Button>
          )}
        </form>
        <SkinToneSelect
          label={messages.skinTone}
          labels={messages.tones}
          tone={tone}
          onChange={setTone}
        />
      </div>

      <div className="grid md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]">
        <EmojiCategories
          label={messages.categories}
          labels={messages.groups}
          category={term ? null : category}
          onChange={(value) => {
            setQuery("")
            setCategory(value)
          }}
        />
        <section className="min-w-0" aria-labelledby={resultsTitleId}>
          <h2
            id={resultsTitleId}
            className="px-3 pt-3 text-sm font-semibold sm:px-4 sm:pt-4"
          >
            {term ? messages.results : messages.groups[category]}
          </h2>
          <span className="sr-only" id={keyboardHintId}>
            {messages.keyboardHint}
          </span>
          <div
            key={term ? `search:${term}` : category}
            className="h-[17rem] overflow-y-auto overscroll-y-contain sm:h-[21rem]"
          >
            {choices.length > 0 ? (
              <EmojiGrid
                buttonsRef={buttons}
                items={choices}
                labelledBy={resultsTitleId}
                describedBy={keyboardHintId}
                copiedGlyph={copyStatus?.success ? copyStatus.glyph : undefined}
                toneLabels={messages.tones}
                onCopy={(emoji) => {
                  void copyEmoji(emoji)
                }}
              />
            ) : (
              <div
                className="grid h-full place-content-center justify-items-center gap-2 px-5 text-center text-sm text-muted-foreground"
                role="status"
              >
                {emptyRecent ? (
                  <>
                    <Clock3 aria-hidden="true" className="size-5" />
                    {messages.noRecent}
                  </>
                ) : (
                  <>
                    <Search aria-hidden="true" className="size-5" />
                    <p className="font-medium text-foreground">
                      {messages.noResults}
                    </p>
                    <p>{messages.tryAnother}</p>
                  </>
                )}
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-2 border-t bg-muted/25 px-3 py-2 text-sm text-muted-foreground sm:px-4">
        <div role="status" className="flex min-w-0 items-center gap-2">
          {copyStatus?.success ? (
            <Check
              aria-hidden="true"
              className="size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
            />
          ) : (
            <Copy aria-hidden="true" className="size-4 shrink-0" />
          )}
          <span className="emoji-picker-glyph">{statusText}</span>
        </div>
        {copyStatus && !copyStatus.success && (
          <Input
            readOnly
            value={copyStatus.glyph}
            className="emoji-picker-glyph w-24 text-center text-lg"
            aria-label={messages.copyFailed}
            onFocus={(event) => event.currentTarget.select()}
          />
        )}
      </div>
    </ToolPanelCard>
  )
}

export default EmojiPicker
