import { useEffect, useId, useRef, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Braces, Pencil, Route, Search, AtSign } from "@workspace/ui/icons"

import { TypeDetails } from "./type-details"
import { schemaMatches, type SchemaIndex } from "../core/schema"
import type { Messages } from "../messages"

const navigationClass =
  "flex w-full min-w-0 flex-wrap items-baseline justify-between gap-1.5 rounded-md px-2.5 py-2 text-start hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-accent aria-pressed:text-accent-foreground"

export function Reference({
  schema,
  sourceName,
  messages,
  onEdit,
}: {
  schema: SchemaIndex
  sourceName?: string
  messages: Messages
  onEdit: () => void
}) {
  const headingId = useId()
  const searchId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const detailRef = useRef<HTMLElement>(null)
  const focusType = useRef(false)
  const [search, setSearch] = useState("")
  const [selection, setSelection] = useState(
    schema.roots[0]?.name ??
      schema.entries.find(
        ({ kind }) => kind !== "scalar" && kind !== "directive"
      )?.name ??
      schema.entries[0]?.name
  )

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (focusType.current) {
      focusType.current = false
      detailRef.current?.focus()
    }
  }, [selection])

  const rootNames = new Set(schema.roots.map(({ name }) => name))
  const query = search.trim().toLowerCase()
  const words = query.split(/\s+/)
  const matches = query
    ? schema.entries.filter((entry) => schemaMatches(entry, words))
    : schema.entries
  const matchedNames = new Set(matches.map(({ name }) => name))
  const active =
    selection === undefined ? undefined : schema.byName.get(selection)

  function openType(name: string) {
    if (name !== selection) {
      focusType.current = true
      setSelection(name)
    }
    setSearch("")
  }

  const groups = [
    {
      label: messages.operations,
      icon: Route,
      items: schema.roots
        .filter(({ name }) => matchedNames.has(name))
        .map(({ kind, name }) => ({
          key: kind,
          name,
          kind: messages[kind],
        })),
    },
    {
      label: messages.types,
      icon: Braces,
      items: matches
        .filter(
          ({ kind, name }) => kind !== "directive" && !rootNames.has(name)
        )
        .map(({ name, kind }) => ({
          key: name,
          name,
          kind: messages[kind],
        })),
    },
    {
      label: messages.directives,
      icon: AtSign,
      items: matches
        .filter(({ kind }) => kind === "directive")
        .map(({ name }) => ({
          key: name,
          name,
          kind: "",
        })),
    },
  ]

  return (
    <ToolPanelCard>
      <CardHeader className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
        <div className="min-w-0 space-y-1">
          {sourceName && (
            <p className="text-sm wrap-anywhere text-muted-foreground">
              <bdi>{sourceName}</bdi>
            </p>
          )}
          <h2
            ref={headingRef}
            id={headingId}
            tabIndex={-1}
            className="text-xl font-semibold focus:outline-none"
          >
            {messages.source}
          </h2>
          {schema.description && (
            <p
              dir="auto"
              className="text-sm wrap-anywhere whitespace-pre-wrap text-muted-foreground"
            >
              {schema.description}
            </p>
          )}
        </div>
        <Button type="button" variant="outline" size="sm" onClick={onEdit}>
          <Pencil aria-hidden="true" data-icon="inline-start" />
          {messages.editSource}
        </Button>
      </CardHeader>
      <ToolPanelCardContent
        padding="none"
        className="grid min-w-0 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]"
      >
        <nav
          aria-labelledby={headingId}
          className="min-w-0 border-b p-3 md:border-e md:border-b-0"
        >
          <label
            htmlFor={searchId}
            className="mb-1.5 block text-xs font-medium"
          >
            {messages.search}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id={searchId}
              type="search"
              autoComplete="off"
              value={search}
              className="ps-8"
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="mt-3 max-h-44 space-y-3 overflow-y-auto p-1 md:max-h-[36rem]">
            {groups.map(
              ({ label, icon: Icon, items }) =>
                items.length > 0 && (
                  <div key={label} className="space-y-1">
                    <h3 className="flex items-center gap-2 px-2.5 text-xs font-semibold text-muted-foreground">
                      <Icon aria-hidden="true" className="size-3.5" />
                      {label}
                    </h3>
                    {items.map(({ key, name, kind }) => (
                      <button
                        key={key}
                        type="button"
                        className={navigationClass}
                        aria-pressed={selection === name}
                        onClick={() => setSelection(name)}
                      >
                        <code dir="ltr" className="text-xs wrap-anywhere">
                          {name}
                        </code>
                        {kind && (
                          <span className="text-xs wrap-anywhere text-muted-foreground">
                            {kind}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )
            )}
            {search.trim() && matches.length === 0 && (
              <p
                role="status"
                className="px-2.5 py-2 text-sm text-muted-foreground"
              >
                {messages.noMatches}
              </p>
            )}
          </div>
        </nav>
        <section
          ref={detailRef}
          tabIndex={-1}
          aria-label={active?.name}
          className="min-w-0 p-4 focus:outline-2 focus:outline-ring sm:p-5"
        >
          {active ? (
            <TypeDetails
              entry={active}
              messages={messages}
              entries={schema.byName}
              onType={openType}
            />
          ) : (
            <p className="text-sm text-muted-foreground">{messages.empty}</p>
          )}
        </section>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
