import { useId, useMemo, useState } from "react"

import { writeCsv } from "@workspace/record-csv"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Download, FilePenLine, Minus, Plus } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { FileChange } from "./core/compare"
import type EnglishMessages from "./messages/en.json"

const filters = ["all", "added", "removed", "modified"] as const
type Filter = (typeof filters)[number]
const icons = { added: Plus, removed: Minus, modified: FilePenLine }
const pageSize = 50

export default function FolderChanges({
  changes,
  language,
  messages,
}: {
  changes: FileChange[]
  language: string
  messages: typeof EnglishMessages
}) {
  const headingId = useId()
  const [kind, setKind] = useState<Filter>("all")
  const [visible, setVisible] = useState(pageSize)
  const byKind = useMemo(() => {
    const groups: Record<Filter, FileChange[]> = {
      all: changes,
      added: [],
      removed: [],
      modified: [],
    }
    for (const change of changes) groups[change.kind].push(change)
    return groups
  }, [changes])
  const filtered = byKind[kind]

  function download() {
    const csv = writeCsv(
      [messages.path, messages.change],
      changes.map(({ path, kind }) => [path, messages[kind]])
    )
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      "folder-changes.csv"
    )
  }

  return (
    <ToolPanelCard role="region" aria-labelledby={headingId}>
      <CardHeader className="flex flex-wrap items-center justify-between gap-3">
        <CardTitle>
          <h2 id={headingId}>{messages.results}</h2>
        </CardTitle>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
          onClick={download}
        >
          <Download data-icon="inline-start" aria-hidden="true" />
          {messages.download}
        </Button>
      </CardHeader>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter}
              type="button"
              size="lg"
              variant={kind === filter ? "default" : "outline"}
              aria-pressed={kind === filter}
              onClick={() => {
                setKind(filter)
                setVisible(pageSize)
              }}
            >
              {messages[filter]}
              <span className="tabular-nums">
                {byKind[filter].length.toLocaleString(language)}
              </span>
            </Button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <p
            role="status"
            className="rounded-lg border bg-muted/20 p-3 text-sm text-muted-foreground"
          >
            {messages.noMatches}
          </p>
        ) : (
          <table className="w-full table-fixed text-start text-sm">
            <thead className="bg-muted/40 text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2 text-start font-medium">
                  {messages.path}
                </th>
                <th
                  scope="col"
                  className="w-32 px-3 py-2 text-start font-medium sm:w-40"
                >
                  {messages.change}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y border-b">
              {filtered.slice(0, visible).map(({ path, kind }) => {
                const Icon = icons[kind]
                return (
                  <tr key={path}>
                    <td className="px-3 py-2.5 font-mono text-xs wrap-anywhere whitespace-pre-wrap">
                      <bdi>{path}</bdi>
                    </td>
                    <td className="px-3 py-2.5">
                      <Badge
                        variant="outline"
                        className="h-auto max-w-full justify-start whitespace-normal"
                      >
                        <Icon className="shrink-0" aria-hidden="true" />
                        {messages[kind]}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
        {filtered.length > visible && (
          <Button
            type="button"
            variant="outline"
            className="self-start"
            onClick={() => setVisible((count) => count + pageSize)}
          >
            {messages.showMore}
          </Button>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
