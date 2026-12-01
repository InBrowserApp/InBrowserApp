import { useEffect, useRef, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { ListTree } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import type { Analysis, Report } from "../core/check"
import type { Messages } from "../messages"

function AnnotationReport({
  report,
  messages,
}: {
  report: Report
  messages: Messages
}) {
  const [selected, setSelected] = useState(() =>
    Math.max(
      0,
      report.pages.findIndex(
        (page) =>
          page.issues.length > 0 ||
          page.links.some((link) => link.issues.length > 0)
      )
    )
  )
  const page = report.pages[selected]!
  const totals = [
    [messages.pages, report.pages.length],
    [messages.links, report.links],
    [messages.issues, report.issues],
  ] as const

  return (
    <>
      <dl className="grid grid-cols-3 gap-2">
        {totals.map(([label, value]) => (
          <div
            key={label}
            className="grid min-w-0 grid-rows-[1fr_auto] rounded-md border bg-muted/30 px-2 py-2"
          >
            <dt className="text-xs [overflow-wrap:anywhere] text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-1 text-base font-semibold tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {report.pages.length > 1 ? (
        <label className="grid gap-1.5 text-sm font-medium">
          {messages.choosePage}
          <select
            dir="ltr"
            className="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2 font-mono text-sm focus-visible:outline-2 focus-visible:outline-ring"
            value={selected}
            onChange={(event) => setSelected(Number(event.currentTarget.value))}
          >
            {report.pages.map(({ location }, index) => (
              <option key={index} value={index}>
                {location || messages.unknownPage}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="text-sm font-medium [overflow-wrap:anywhere]">
          <bdi>{page.location || messages.unknownPage}</bdi>
        </p>
      )}
      {page.issues.length > 0 && (
        <ul className="grid gap-1 text-sm text-destructive">
          {page.issues.map((issue) => (
            <li key={issue}>{messages[issue]}</li>
          ))}
        </ul>
      )}
      {page.selfUnchecked && (
        <p className="text-sm text-muted-foreground">
          {messages.selfUnchecked}
        </p>
      )}
      <div
        className="max-h-112 overflow-auto rounded-lg border"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling in the report.
        tabIndex={0}
        role="region"
        aria-label={messages.results}
      >
        <table className="w-full table-fixed text-sm">
          <thead className="sticky top-0 bg-muted text-xs text-muted-foreground">
            <tr>
              <th
                scope="col"
                className="w-[23%] px-2 py-2 text-start [overflow-wrap:anywhere]"
              >
                {messages.language}
              </th>
              <th
                scope="col"
                className="w-[37%] px-2 py-2 text-start [overflow-wrap:anywhere]"
              >
                {messages.alternate}
              </th>
              <th
                scope="col"
                className="w-[40%] px-2 py-2 text-start [overflow-wrap:anywhere]"
              >
                {messages.status}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {page.links.map(
              ({ language, href, issues, returnUnchecked }, index) => (
                <tr key={index} className="align-top">
                  <th
                    scope="row"
                    className="px-2 py-2 text-start font-normal [overflow-wrap:anywhere]"
                  >
                    <bdi>{language || messages.missingValue}</bdi>
                  </th>
                  <td className="px-2 py-2 [overflow-wrap:anywhere]">
                    <bdi>{href || messages.missingValue}</bdi>
                  </td>
                  <td className="px-2 py-2 text-xs [overflow-wrap:anywhere]">
                    {issues.length > 0 && (
                      <ul className="grid gap-1 text-destructive">
                        {issues.map((issue) => (
                          <li key={issue}>{messages[issue]}</li>
                        ))}
                      </ul>
                    )}
                    {returnUnchecked && (
                      <p className="text-muted-foreground">
                        {messages.returnUnchecked}
                      </p>
                    )}
                    {issues.length === 0 && !returnUnchecked && (
                      <p>{messages.ok}</p>
                    )}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}

export function ResultPanel({
  analysis,
  messages,
}: {
  analysis: Analysis
  messages: Messages
}) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (analysis.status !== "empty") title.current?.focus()
  }, [analysis])

  return (
    <ToolPanelCard className="min-w-0 lg:h-fit lg:self-start">
      <CardHeader className="border-b pb-4">
        <h2
          ref={title}
          tabIndex={-1}
          className="flex items-center gap-2 text-base font-medium outline-none"
        >
          <ListTree
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          {messages.results}
        </h2>
      </CardHeader>
      <ToolPanelCardContent className="gap-3">
        {analysis.status === "ok" ? (
          <AnnotationReport report={analysis} messages={messages} />
        ) : (
          <p
            role="status"
            className={cn(
              "text-sm",
              analysis.status === "sitemapError"
                ? "text-destructive"
                : "text-muted-foreground"
            )}
          >
            {messages[analysis.status]}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
