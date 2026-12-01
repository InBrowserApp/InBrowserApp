import { diffLines } from "diff"
import { useId, useState, type ReactNode, type RefObject } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronDown, Search } from "@workspace/ui/icons"

import { displayYaml } from "../core/yaml"
import type { Change, Group, Kind } from "../core/compare"
import type { Messages } from "../messages"

const groups: Group[] = ["endpoints", "webhooks", "components", "document"]
const kinds: Kind[] = ["added", "removed", "modified"]

const statusStyles: Record<Kind, string> = {
  added: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  removed: "bg-rose-500/15 text-rose-800 dark:text-rose-300",
  modified: "bg-amber-500/15 text-amber-900 dark:text-amber-300",
}

function DiffValue({
  caption,
  children,
}: {
  caption: string
  children: ReactNode
}) {
  return (
    <div className="min-w-0 space-y-2">
      <p className="text-xs font-semibold text-muted-foreground">{caption}</p>
      <pre
        dir="ltr"
        className="max-h-72 overflow-auto rounded-md bg-muted p-3 text-start text-xs leading-5"
      >
        <code>{children}</code>
      </pre>
    </div>
  )
}

function ChangeValues({
  change,
  messages,
}: {
  change: Change
  messages: Messages
}) {
  if (change.kind === "added") {
    return (
      <DiffValue caption={messages.after}>
        {displayYaml(change.after)}
      </DiffValue>
    )
  }
  if (change.kind === "removed") {
    return (
      <DiffValue caption={messages.before}>
        {displayYaml(change.before)}
      </DiffValue>
    )
  }

  const before = displayYaml(change.before)
  const after = displayYaml(change.after)
  const parts = diffLines(before, after, {
    ignoreNewlineAtEof: true,
    timeout: 150,
  })

  return (
    <>
      <DiffValue caption={messages.before}>
        {parts
          ?.filter((part) => !part.added)
          .map((part, index) => (
            <span
              key={index}
              className={part.removed ? statusStyles.removed : undefined}
            >
              {part.value}
            </span>
          )) ?? before}
      </DiffValue>
      <DiffValue caption={messages.after}>
        {parts
          ?.filter((part) => !part.removed)
          .map((part, index) => (
            <span
              key={index}
              className={part.added ? statusStyles.added : undefined}
            >
              {part.value}
            </span>
          )) ?? after}
      </DiffValue>
    </>
  )
}

function ChangeRow({
  change,
  messages,
}: {
  change: Change
  messages: Messages
}) {
  const [expanded, setExpanded] = useState(false)
  return (
    <details
      className="group rounded-md border bg-card"
      onToggle={(event) => setExpanded(event.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <span
          className={`shrink-0 rounded-sm px-1.5 py-0.5 text-xs font-medium ${statusStyles[change.kind]}`}
        >
          {messages[change.kind]}
        </span>
        <code
          dir="ltr"
          className="min-w-0 flex-1 text-xs wrap-anywhere sm:text-sm"
        >
          {change.label}
        </code>
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground group-open:rotate-180"
        />
      </summary>
      {expanded && (
        <div
          className={`grid gap-3 border-t p-3 ${change.kind === "modified" ? "lg:grid-cols-2" : ""}`}
        >
          <ChangeValues change={change} messages={messages} />
        </div>
      )}
    </details>
  )
}

export function ComparisonResults({
  changes,
  lang,
  messages,
  headingRef,
}: {
  changes: Change[]
  lang: string
  messages: Messages
  headingRef: RefObject<HTMLHeadingElement | null>
}) {
  const searchId = useId()
  const [query, setQuery] = useState("")
  const [kind, setKind] = useState<Kind | "all">("all")

  const counts = { all: changes.length, added: 0, removed: 0, modified: 0 }
  for (const entry of changes) counts[entry.kind]++

  const number = new Intl.NumberFormat(lang)
  const search = query.trim().toLowerCase()
  const visible = changes.filter(
    (change) =>
      (kind === "all" || change.kind === kind) &&
      change.label.toLowerCase().includes(search)
  )

  return (
    <ToolPanelCard className="min-w-0">
      <CardHeader className="border-b pb-4">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-lg font-semibold outline-none"
        >
          {messages.results}
        </h2>
      </CardHeader>
      <ToolPanelCardContent className="gap-4">
        {changes.length === 0 ? (
          <p className="text-sm text-muted-foreground">{messages.equal}</p>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {(["all", ...kinds] as const).map((filter) => (
                <Button
                  key={filter}
                  type="button"
                  variant={kind === filter ? "secondary" : "outline"}
                  size="sm"
                  aria-pressed={kind === filter}
                  onClick={() => setKind(filter)}
                >
                  {messages[filter]}{" "}
                  <span className="text-muted-foreground">
                    {number.format(counts[filter])}
                  </span>
                </Button>
              ))}
            </div>
            <div>
              <label
                htmlFor={searchId}
                className="mb-1.5 block text-xs font-medium"
              >
                {messages.search}
              </label>
              <div className="relative max-w-sm">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id={searchId}
                  type="search"
                  value={query}
                  className="ps-8"
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </div>
            {visible.length === 0 && (
              <p role="status" className="text-sm text-muted-foreground">
                {messages.noMatches}
              </p>
            )}
            {groups.map((group) => {
              const entries = visible.filter((change) => change.group === group)
              if (!entries.length) return null
              return (
                <section key={group} className="space-y-2">
                  <h3 className="text-sm font-semibold">{messages[group]}</h3>
                  {entries.map((change) => (
                    <ChangeRow
                      change={change}
                      messages={messages}
                      key={change.key}
                    />
                  ))}
                </section>
              )
            })}
          </>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
