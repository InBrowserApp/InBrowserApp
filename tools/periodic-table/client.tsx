import { useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { List, Search, Table2, X } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import {
  formatConfiguration,
  formatMass,
  searchElements,
  type Element,
  type Messages,
  type View,
} from "./core/elements"
import { familyStyles } from "./family-styles"
import { FamilyLegend, Results } from "./results"

type Props = { lang: string; names: string[]; messages: Messages }

function Properties({
  element,
  name,
  lang,
  messages: m,
}: {
  element: Element
  name: string
  lang: string
  messages: Messages
}) {
  const facts = [
    [m.atomicNumber, element.number],
    [
      m.atomicMass,
      <>
        {formatMass(element.mass, lang)} u
        {element.isotope && (
          <bdi
            dir="ltr"
            className="ms-1 font-normal whitespace-nowrap text-muted-foreground"
          >
            (<sup>{element.isotope}</sup>
            {element.symbol})
          </bdi>
        )}
      </>,
    ],
    [m.group, element.group ?? "—"],
    [m.period, element.period],
  ] as const
  return (
    <div className="grid gap-3 border-b bg-muted/25 px-3 py-3 sm:grid-cols-[minmax(12rem,1fr)_2fr] sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <bdi
          className={cn(
            "grid size-14 shrink-0 place-items-center rounded-lg border font-mono text-2xl font-semibold",
            familyStyles[element.family]
          )}
        >
          {element.symbol}
        </bdi>
        <div className="min-w-0">
          <h2 className="text-xl leading-tight font-semibold wrap-anywhere first-letter:uppercase">
            {name}
          </h2>
          <p className="text-xs text-muted-foreground">
            {m.families[element.family]}
          </p>
        </div>
      </div>
      <dl className="grid min-w-0 grid-cols-2 content-center gap-x-2 gap-y-2 sm:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-sm font-semibold tabular-nums">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
        <div className="col-span-full">
          <dt className="text-xs text-muted-foreground">
            {m.electronConfiguration}
          </dt>
          <dd className="flex flex-wrap items-baseline gap-x-2 text-sm font-semibold">
            <bdi dir="ltr" className="font-mono wrap-anywhere">
              {formatConfiguration(element.configuration)}
            </bdi>
            {element.predicted && (
              <span className="text-xs font-normal text-muted-foreground">
                {m.predicted}
              </span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  )
}

export default function Client({ lang, names, messages: m }: Props) {
  const [query, setQuery] = useState("")
  const [selected, select] = useState<number | null>(6)
  const [view, setView] = useState<View>("table")
  const resultsRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const searchId = useId()
  const matches = searchElements(query, names)
  const current =
    matches.find(({ number }) => number === selected) ?? matches[0]

  function changeQuery(value: string) {
    setQuery(value)
    select(value.trim() ? null : (current?.number ?? 6))
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b p-3 sm:px-4">
        <div className="min-w-0 flex-1 basis-52 sm:max-w-md">
          <label
            htmlFor={searchId}
            className="mb-1.5 block text-sm font-medium"
          >
            {m.search}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute inset-s-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              ref={searchRef}
              id={searchId}
              value={query}
              placeholder={m.searchPlaceholder}
              onChange={(event) => changeQuery(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "ArrowDown" &&
                  !event.nativeEvent.isComposing &&
                  current
                ) {
                  event.preventDefault()
                  resultsRef.current
                    ?.querySelector<HTMLButtonElement>(
                      `[data-element="${current.number}"]`
                    )
                    ?.focus()
                }
              }}
              className={cn("h-9 ps-8", query && "pe-9")}
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <Button
                variant="ghost"
                size="icon-sm"
                type="button"
                aria-label={m.clearSearch}
                className="absolute inset-e-1 top-1/2 -translate-y-1/2"
                onClick={() => {
                  changeQuery("")
                  searchRef.current?.focus()
                }}
              >
                <X aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
        <div role="group" aria-label={m.view} className="flex flex-wrap gap-1">
          <Button
            variant={view === "table" ? "secondary" : "outline"}
            size="lg"
            aria-pressed={view === "table"}
            onClick={() => setView("table")}
          >
            <Table2 aria-hidden="true" />
            {m.table}
          </Button>
          <Button
            variant={view === "list" ? "secondary" : "outline"}
            size="lg"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            <List aria-hidden="true" />
            {m.list}
          </Button>
        </div>
      </div>
      {current ? (
        <>
          <Properties
            element={current}
            name={names[current.number - 1]!}
            lang={lang}
            messages={m}
          />
          <Results
            matches={matches}
            selected={current}
            select={select}
            names={names}
            messages={m}
            view={view}
            resultsRef={resultsRef}
          />
          {view === "table" && <FamilyLegend messages={m} />}
        </>
      ) : (
        <p
          role="status"
          className="px-4 py-12 text-center text-sm text-muted-foreground"
        >
          {m.noResults}
        </p>
      )}
    </div>
  )
}
