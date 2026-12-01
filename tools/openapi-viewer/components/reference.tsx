import { useEffect, useId, useRef, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Braces, Pencil, Route, Search } from "@workspace/ui/icons"

import { Method } from "./method"
import { OperationDetails, SchemaDetails } from "./operation-details"
import { Details, Unresolved } from "./payload"
import { object, text, type ApiDocument } from "../core/document"
import type { Messages } from "../messages"

export function Reference({
  document,
  sourceName,
  messages,
  onEdit,
}: {
  document: ApiDocument
  sourceName?: string
  messages: Messages
  onEdit: () => void
}) {
  const titleId = useId()
  const searchId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const detailsRef = useRef<HTMLElement>(null)
  const focusDetails = useRef(false)
  const [query, setQuery] = useState("")
  const [selection, setSelection] = useState(
    document.operations[0]?.key ?? document.schemas[0]?.key
  )
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (focusDetails.current) {
      focusDetails.current = false
      detailsRef.current?.focus()
    }
  }, [selection])

  const words = query.trim().toLowerCase().split(/\s+/)
  function matches(...values: string[]) {
    const label = values.join(" ").toLowerCase()
    return words.every((word) => label.includes(word))
  }

  const operations = document.operations.filter((operation) =>
    matches(
      operation.method,
      operation.path,
      operation.name,
      text(operation.data.operationId),
      Array.isArray(operation.data.tags) ? operation.data.tags.join(" ") : ""
    )
  )
  const schemas = document.schemas.filter((schema) => matches(schema.name))
  const operation = document.operations.find(({ key }) => key === selection)
  const schema = document.schemas.find(({ key }) => key === selection)
  const servers = Array.isArray(document.root.servers)
    ? document.root.servers
    : []

  function selectSchema(key: string) {
    if (key !== selection) {
      focusDetails.current = true
      setSelection(key)
    }
    setQuery("")
  }

  const navigationClass =
    "flex w-full min-w-0 flex-col items-start gap-1 rounded-md px-2.5 py-2 text-start hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-accent aria-pressed:text-accent-foreground"

  return (
    <ToolPanelCard>
      <CardHeader className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
        <div className="min-w-0 space-y-1">
          {sourceName && (
            <p className="text-sm wrap-anywhere text-muted-foreground">
              <bdi>{sourceName}</bdi>
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id={titleId}
              ref={headingRef}
              tabIndex={-1}
              className="text-xl font-semibold wrap-anywhere focus:outline-none"
            >
              <bdi>{document.title}</bdi>
            </h2>
            <span
              dir="ltr"
              className="rounded bg-muted px-2 py-0.5 font-mono text-xs wrap-anywhere"
            >
              {document.version}
            </span>
          </div>
          {document.description && (
            <p
              dir="auto"
              className="max-w-3xl text-sm wrap-anywhere whitespace-pre-wrap text-muted-foreground"
            >
              {document.description}
            </p>
          )}
          {servers.length > 0 && (
            <Details title={messages.servers}>
              <ul className="grid gap-1">
                {servers.map((server, index) => (
                  <li
                    key={index}
                    dir="ltr"
                    className="font-mono text-xs wrap-anywhere"
                  >
                    {text(object(server).url)}
                  </li>
                ))}
              </ul>
            </Details>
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
          aria-labelledby={titleId}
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
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="ps-8"
            />
          </div>
          <div className="mt-3 max-h-44 space-y-3 overflow-y-auto p-1 md:max-h-[36rem]">
            {[
              {
                label: messages.operations,
                entries: operations.filter((entry) => !entry.webhook),
              },
              {
                label: messages.webhooks,
                entries: operations.filter((entry) => entry.webhook),
              },
            ]
              .filter(({ entries }) => entries.length)
              .map(({ label, entries }) => (
                <div key={label} className="space-y-1">
                  <h3 className="flex items-center gap-2 px-2.5 text-xs font-semibold text-muted-foreground">
                    <Route aria-hidden="true" className="size-3.5" />
                    {label}
                  </h3>
                  {entries.map((entry) => (
                    <button
                      key={entry.key}
                      type="button"
                      className={navigationClass}
                      aria-pressed={selection === entry.key}
                      onClick={() => setSelection(entry.key)}
                    >
                      <span
                        dir="ltr"
                        className="flex w-full min-w-0 items-baseline gap-2 text-left"
                      >
                        <Method method={entry.method} />
                        <code className="text-xs wrap-anywhere">
                          {entry.path}
                        </code>
                      </span>
                      {entry.name && (
                        <span
                          dir="auto"
                          className="text-xs wrap-anywhere text-muted-foreground"
                        >
                          {entry.name}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ))}
            {schemas.length > 0 && (
              <div className="space-y-1">
                <h3 className="flex items-center gap-2 px-2.5 text-xs font-semibold text-muted-foreground">
                  <Braces aria-hidden="true" className="size-3.5" />
                  {messages.schemas}
                </h3>
                {schemas.map((entry) => (
                  <button
                    key={entry.key}
                    type="button"
                    className={navigationClass}
                    aria-pressed={selection === entry.key}
                    onClick={() => setSelection(entry.key)}
                  >
                    <code dir="ltr" className="text-xs wrap-anywhere">
                      {entry.name}
                    </code>
                  </button>
                ))}
              </div>
            )}
            {query.trim() &&
              operations.length === 0 &&
              schemas.length === 0 && (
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
          ref={detailsRef}
          tabIndex={-1}
          aria-label={
            operation ? `${operation.method} ${operation.path}` : schema?.name
          }
          className="min-w-0 space-y-4 p-4 focus:outline-2 focus:outline-ring sm:p-5"
        >
          {document.unresolvedPaths.length > 0 && (
            <div className="space-y-2 rounded-md border p-3">
              {Array.from(new Set(document.unresolvedPaths), (reference) => (
                <Unresolved
                  key={reference}
                  reference={reference}
                  messages={messages}
                />
              ))}
            </div>
          )}
          {operation && (
            <OperationDetails
              key={operation.key}
              document={document}
              operation={operation}
              messages={messages}
              onSchema={selectSchema}
            />
          )}
          {schema && (
            <SchemaDetails
              key={schema.key}
              document={document}
              schema={schema}
              messages={messages}
              onSchema={selectSchema}
            />
          )}
          {!operation && !schema && document.unresolvedPaths.length === 0 && (
            <p className="text-sm text-muted-foreground">
              {messages.emptyDocument}
            </p>
          )}
        </section>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
