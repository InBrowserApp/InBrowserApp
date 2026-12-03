import { useEffect, useMemo, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Search } from "@workspace/ui/icons"
import { groupNames, type Comparison, type SitemapGroup } from "./core/sitemap"
import type { Messages } from "./messages"

const pageSize = 80

export function SitemapResults({
  comparison,
  messages: m,
  lang,
}: {
  comparison: Comparison
  messages: Messages
  lang: string
}) {
  const { groups } = comparison
  const firstDifference = groupNames.find(
    (key) => key !== "shared" && groups[key].length > 0
  )
  const [group, setGroup] = useState<SitemapGroup>(firstDifference ?? "added")
  const [query, setQuery] = useState("")
  const [limit, setLimit] = useState(pageSize)
  const heading = useRef<HTMLHeadingElement>(null)
  const number = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const shown = useMemo(() => {
    const term = query.trim().toLowerCase()
    return groups[group].filter((row) => row.url.toLowerCase().includes(term))
  }, [group, groups, query])
  useEffect(() => heading.current?.focus(), [])

  return (
    <ToolPanelCard>
      <CardHeader className="gap-1 pb-3">
        <CardTitle>
          <h2 ref={heading} tabIndex={-1}>
            {m.results}
          </h2>
        </CardTitle>
        <p className="text-sm text-muted-foreground">{m[comparison.type]}</p>
      </CardHeader>
      <ToolPanelCardContent padding="none">
        <div className="flex flex-wrap gap-2 px-3 pb-3 sm:px-4">
          {groupNames.map((key) => (
            <Button
              type="button"
              key={key}
              aria-pressed={group === key}
              variant={group === key ? "secondary" : "ghost"}
              size="sm"
              className="min-h-10"
              onClick={() => {
                setGroup(key)
                setLimit(pageSize)
              }}
            >
              {m[key]}{" "}
              <bdi className="text-xs text-muted-foreground tabular-nums">
                {number.format(groups[key].length)}
              </bdi>
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-y bg-muted/20 px-3 py-2.5 sm:px-4">
          <div className="relative min-w-0 flex-1 basis-36">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              className="h-10 bg-background ps-8"
              aria-label={m.search}
              placeholder={m.search}
              value={query}
              onChange={(event) => {
                setQuery(event.currentTarget.value)
                setLimit(pageSize)
              }}
            />
          </div>
          <ToolCopyButton
            value={() => shown.map(({ url }) => url).join("\n")}
            disabled={shown.length === 0}
            className="min-h-10"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
        </div>
        {shown.length > 0 ? (
          <ul role="list" className="divide-y">
            {shown.slice(0, limit).map((row) => (
              <li
                key={row.url}
                className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1 px-3 py-3 text-sm sm:px-4"
              >
                <bdi
                  dir="ltr"
                  className="min-w-0 flex-1 basis-52 wrap-anywhere"
                >
                  {row.url}
                </bdi>
                {group === "duplicate" && (
                  <span className="flex gap-3 text-xs text-muted-foreground tabular-nums">
                    <span>
                      {m.before}{" "}
                      <bdi className="font-medium text-foreground">
                        {number.format(row.before)}
                      </bdi>
                    </span>
                    <span>
                      {m.after}{" "}
                      <bdi className="font-medium text-foreground">
                        {number.format(row.after)}
                      </bdi>
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p
            role="status"
            className="px-4 py-8 text-center text-sm text-muted-foreground"
          >
            {groups[group].length
              ? m.noMatches
              : !firstDifference && group === "added"
                ? m.same
                : m.none}
          </p>
        )}
        {shown.length > limit && (
          <div className="border-t px-4 py-3 text-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLimit(limit + pageSize)}
            >
              {m.showMore}
            </Button>
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
