import { useId, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Code, FileText, ListTree } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { calculateSpecificity } from "./core/specificity"

import type { Messages } from "./messages"

const sample = `#app .link,
nav a:hover,
:where(#app) .link,
article:nth-child(2n of .card, #featured)`

function normalizeSelectors(source: string, prefixes: ReadonlySet<string>) {
  const sheet = new CSSStyleSheet()
  for (const prefix of prefixes) {
    sheet.insertRule(
      `@namespace ${prefix} "urn:inbrowser:selector";`,
      sheet.cssRules.length
    )
  }
  // This declaration marks the block appended after the selector list.
  const probe = "--inbrowser-selector-probe"
  const index = sheet.insertRule(
    `${source} {${probe}:1;}`,
    sheet.cssRules.length
  )
  const rule = sheet.cssRules[index]
  return rule instanceof CSSStyleRule &&
    rule.style.getPropertyValue(probe) === "1"
    ? rule.selectorText
    : undefined
}

export default function CssSpecificityCalculator({
  messages,
}: {
  messages: Messages
}) {
  const [source, setSource] = useState("")
  const sourceLabel = useId()
  const sourceHint = useId()
  const resultLabel = useId()
  const result = calculateSpecificity(source, normalizeSelectors)

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)]">
      <ToolPanelCard className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <h2
            id={sourceLabel}
            className="flex items-center gap-2 text-base font-medium"
          >
            <Code aria-hidden="true" className="size-4 text-muted-foreground" />
            {messages.input}
          </h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setSource(sample)}
          >
            <FileText aria-hidden="true" data-icon="inline-start" />
            {messages.useSample}
          </Button>
        </CardHeader>
        <ToolPanelCardContent className="gap-2">
          <Textarea
            dir="ltr"
            aria-labelledby={sourceLabel}
            aria-describedby={sourceHint}
            value={source}
            onChange={(event) => setSource(event.currentTarget.value)}
            aria-invalid={
              result.status === "invalid" || result.status === "nesting"
            }
            placeholder="#app .link, nav a:hover"
            autoCapitalize="none"
            spellCheck={false}
            className="min-h-40 resize-y font-mono text-sm leading-relaxed"
          />
          <p id={sourceHint} className="text-sm text-muted-foreground">
            {messages.hint}
          </p>
        </ToolPanelCardContent>
      </ToolPanelCard>

      <ToolPanelCard className="min-w-0">
        <CardHeader className="border-b pb-4">
          <h2
            id={resultLabel}
            className="flex items-center gap-2 text-base font-medium"
          >
            <ListTree
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.result}
          </h2>
        </CardHeader>
        <ToolPanelCardContent>
          {result.status === "ok" ? (
            <div className="max-h-96 overflow-auto rounded-lg border">
              <table
                dir="ltr"
                className="w-full table-fixed text-sm"
                aria-labelledby={resultLabel}
              >
                <thead className="sticky top-0 bg-muted text-xs font-medium text-muted-foreground">
                  <tr>
                    <th
                      scope="col"
                      dir="auto"
                      className="w-[40%] px-2 py-2 text-left [overflow-wrap:anywhere]"
                    >
                      {messages.selector}
                    </th>
                    <th
                      scope="col"
                      aria-label={messages.ids}
                      title={messages.ids}
                      className="w-[12%] px-1 py-2 text-center"
                    >
                      ID
                    </th>
                    <th
                      scope="col"
                      dir="auto"
                      className="w-[24%] px-1 py-2 text-center [overflow-wrap:anywhere]"
                    >
                      {messages.classes}
                    </th>
                    <th
                      scope="col"
                      dir="auto"
                      className="w-[24%] px-1 py-2 text-center [overflow-wrap:anywhere]"
                    >
                      {messages.types}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {result.rows.map(({ selector, a, b, c, highest }, index) => (
                    <tr key={index} className={cn(highest && "bg-muted/50")}>
                      <th
                        scope="row"
                        className="px-2 py-2 text-start font-normal"
                      >
                        <code
                          dir="ltr"
                          className="block text-xs [overflow-wrap:anywhere]"
                        >
                          {selector}
                        </code>
                        {highest && (
                          <span className="mt-1 inline-block rounded-sm bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-foreground">
                            {messages.highest}
                          </span>
                        )}
                      </th>
                      {[a, b, c].map((count, column) => (
                        <td
                          key={column}
                          className="px-1 py-2 text-center font-mono tabular-nums"
                        >
                          {count}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p
              role="status"
              className={cn(
                "text-sm",
                result.status === "empty"
                  ? "text-muted-foreground"
                  : "text-destructive"
              )}
            >
              {messages[result.status]}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
