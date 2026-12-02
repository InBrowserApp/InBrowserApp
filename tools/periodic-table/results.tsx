import type { KeyboardEvent, RefObject } from "react"
import { cn } from "@workspace/ui/lib/utils"

import {
  elements,
  nextElement,
  type Element,
  type Messages,
  type View,
} from "./core/elements"
import { familyStyles } from "./family-styles"

type Props = {
  matches: Element[]
  selected: Element
  select: (number: number) => void
  names: string[]
  messages: Messages
  view: View
  resultsRef: RefObject<HTMLDivElement | null>
}

const groups = Array.from({ length: 18 }, (_, index) => index + 1)
const periods = groups.slice(0, 7)

export function Results({
  matches,
  selected,
  select,
  names,
  messages: m,
  view,
  resultsRef,
}: Props) {
  const matching = new Set(matches.map(({ number }) => number))

  function keyDown(event: KeyboardEvent<HTMLButtonElement>, element: Element) {
    const next = nextElement(element, matches, event.key, view)
    if (!next) return
    event.preventDefault()
    select(next.number)
    resultsRef.current
      ?.querySelector<HTMLButtonElement>(`[data-element="${next.number}"]`)
      ?.focus()
  }

  function resultButtonProps(element: Element) {
    const pressed = element.number === selected.number
    const searchMatch =
      view === "table" &&
      matching.size < elements.length &&
      matching.has(element.number)
    return {
      "data-element": element.number,
      "aria-pressed": pressed,
      tabIndex: pressed || searchMatch ? 0 : -1,
      onClick: () => select(element.number),
      onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) =>
        keyDown(event, element),
    }
  }

  if (view === "list") {
    return (
      <div
        ref={resultsRef}
        role="group"
        aria-label={m.list}
        className="grid max-h-[33rem] gap-1 overflow-auto px-3 py-3 sm:px-4"
      >
        {matches.map((element) => {
          const { number, symbol, family } = element
          return (
            <button
              key={number}
              type="button"
              {...resultButtonProps(element)}
              className="flex min-h-12 items-center gap-3 rounded-md border border-transparent px-2 text-start hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:border-primary/40 aria-pressed:bg-accent"
            >
              <bdi className="w-7 shrink-0 text-center text-xs text-muted-foreground tabular-nums">
                {number}
              </bdi>
              <bdi
                className={cn(
                  "flex h-8 w-9 shrink-0 items-center justify-center rounded border font-mono text-sm font-semibold",
                  familyStyles[family]
                )}
              >
                {symbol}
              </bdi>
              <span className="min-w-0 flex-1 text-sm font-medium wrap-anywhere">
                {names[number - 1]}
              </span>
              <span className="hidden text-end text-xs text-muted-foreground sm:block">
                {m.families[family]}
              </span>
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div
      ref={resultsRef}
      role="group"
      aria-label={m.board}
      className="overflow-x-auto px-3 py-3 sm:px-4"
      dir="ltr"
    >
      <div className="grid min-w-[48rem] grid-cols-[1.25rem_repeat(18,minmax(0,1fr))] grid-rows-[1.15rem_repeat(7,3.1rem)_3.65rem_3.1rem] gap-1">
        {groups.map((group) => (
          <span
            key={group}
            aria-hidden="true"
            className="self-center text-center text-xs text-muted-foreground tabular-nums"
            style={{ gridRow: 1, gridColumn: group + 1 }}
          >
            {group}
          </span>
        ))}
        {periods.map((period) => (
          <span
            key={period}
            aria-hidden="true"
            className="self-center text-center text-xs text-muted-foreground tabular-nums"
            style={{ gridRow: period + 1, gridColumn: 1 }}
          >
            {period}
          </span>
        ))}
        {["57–71", "89–103"].map((range, index) => (
          <span
            key={range}
            aria-hidden="true"
            className="grid place-items-center rounded border border-dashed text-center text-[0.64rem] text-muted-foreground tabular-nums"
            style={{ gridRow: index + 7, gridColumn: 4 }}
          >
            {range}
          </span>
        ))}
        {elements.map((element) => {
          const { number, symbol, family, row, column } = element
          const label = `${names[number - 1]} (${symbol}) · ${number}`
          return (
            <button
              key={number}
              type="button"
              {...resultButtonProps(element)}
              style={{ gridRow: row + 1, gridColumn: column + 1 }}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-md border leading-tight focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:opacity-30 aria-pressed:z-10 aria-pressed:ring-2 aria-pressed:ring-ring aria-pressed:ring-offset-1 aria-pressed:ring-offset-background",
                familyStyles[family],
                row === 8 && "mt-2"
              )}
              aria-label={label}
              title={label}
              disabled={!matching.has(number)}
            >
              <span className="text-[0.65rem] tabular-nums">{number}</span>
              <span className="font-mono text-base font-semibold sm:text-lg">
                {symbol}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function FamilyLegend({ messages: m }: { messages: Messages }) {
  const families = Object.keys(m.families) as (keyof typeof m.families)[]
  return (
    <div
      className="border-t px-3 py-3 sm:px-4"
      role="group"
      aria-label={m.legend}
    >
      <p className="mb-2 text-xs font-medium">{m.legend}</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
        {families.map((family) => (
          <li
            key={family}
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2.5 shrink-0 rounded-sm border",
                familyStyles[family]
              )}
            />
            {m.families[family]}
          </li>
        ))}
      </ul>
    </div>
  )
}
