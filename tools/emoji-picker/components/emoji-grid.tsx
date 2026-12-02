import { useState, type KeyboardEvent, type RefObject } from "react"

import { Check } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { SKIN_MODIFIERS, type EmojiChoice } from "../core/emoji"

function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  const grid = event.currentTarget
  const buttons = grid.querySelectorAll("button")
  const index = Array.from(buttons).findIndex(
    (button) => button === event.target
  )
  const { gridTemplateColumns, direction } = getComputedStyle(grid)
  const columns = gridTemplateColumns.split(" ").length
  const destinations: Partial<Record<string, number>> = {
    ArrowLeft: index + (direction === "rtl" ? 1 : -1),
    ArrowRight: index + (direction === "rtl" ? -1 : 1),
    ArrowUp: index - columns,
    ArrowDown: index + columns,
    Home: 0,
    End: buttons.length - 1,
  }
  const nextIndex = destinations[event.key]

  if (nextIndex !== undefined) {
    event.preventDefault()
    buttons[nextIndex]?.focus()
  }
}

type GridProps = Readonly<{
  buttonsRef: RefObject<HTMLDivElement | null>
  items: readonly EmojiChoice[]
  labelledBy: string
  describedBy: string
  copiedGlyph?: string
  toneLabels: readonly string[]
  onCopy: (emoji: EmojiChoice) => void
}>

function EmojiGrid({
  buttonsRef,
  items,
  labelledBy,
  describedBy,
  copiedGlyph,
  toneLabels,
  onCopy,
}: GridProps) {
  const [focusedGlyph, setFocusedGlyph] = useState<string>()
  const tabStop = items.some((item) => item.glyph === focusedGlyph)
    ? focusedGlyph
    : items[0]?.glyph

  return (
    <div
      ref={buttonsRef}
      role="group"
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1 p-3 sm:grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] sm:p-4"
      onKeyDown={moveFocus}
    >
      {items.map((item) => {
        const copied = item.glyph === copiedGlyph
        const modifiers = new Set(item.glyph.match(/\p{Emoji_Modifier}/gu))
        const tones = Array.from(
          modifiers,
          (modifier) =>
            toneLabels[
              SKIN_MODIFIERS.findIndex((candidate) => candidate === modifier)
            ]
        )
        const name = tones.length
          ? `${item.name} (${tones.join(" · ")})`
          : item.name

        return (
          <button
            key={item.glyph}
            type="button"
            aria-label={name}
            title={name}
            tabIndex={item.glyph === tabStop ? 0 : -1}
            onFocus={() => setFocusedGlyph(item.glyph)}
            onClick={() => onCopy(item)}
            className={cn(
              "relative grid h-11 min-w-0 cursor-pointer place-items-center rounded-lg border border-transparent text-[1.65rem] leading-none outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring sm:h-12",
              copied
                ? "border-emerald-600/30 bg-emerald-500/10"
                : "hover:border-border hover:bg-muted"
            )}
          >
            <span
              aria-hidden="true"
              className="emoji-picker-glyph max-w-full overflow-hidden"
            >
              {item.glyph}
            </span>
            {copied && (
              <Check
                aria-hidden="true"
                className="absolute end-0.5 top-0.5 size-3 text-emerald-700 dark:text-emerald-400"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

export { EmojiGrid }
