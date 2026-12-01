import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { List, TriangleAlert } from "@workspace/ui/icons"

import type { XPathOutcome } from "./core/evaluate"
import type Messages from "./messages/en.json"

const previewLimit = 32_000

export function XPathResults({
  outcome,
  messages: m,
  lang,
}: {
  outcome: XPathOutcome | null
  messages: typeof Messages
  lang: string
}) {
  const format = new Intl.NumberFormat(lang)
  const invalid = outcome && ("detail" in outcome || "line" in outcome)
  let status = outcome ? m[outcome.kind] : m.empty
  if (outcome?.kind === "nodes") {
    status = outcome.count
      ? m.nodes.replace("{count}", format.format(outcome.count))
      : m.noMatches
  }
  if (outcome?.kind === "invalidNamespaces") {
    status = m.invalidNamespaces.replace("{line}", format.format(outcome.line))
  }

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <List className="size-4 shrink-0" aria-hidden="true" />
          <h2>{m.results}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-3">
        <p
          role={invalid ? "alert" : "status"}
          className={`flex items-start gap-2 text-sm ${invalid ? "text-destructive" : "text-muted-foreground"}`}
        >
          {invalid && (
            <TriangleAlert
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
          )}
          {status}
        </p>
        {outcome?.defaultPrefix && (
          <p className="text-sm text-muted-foreground">
            {m.defaultPrefix.replace("{prefix}", outcome.defaultPrefix)}
          </p>
        )}
        {outcome && "detail" in outcome && (
          <p dir="auto" className="text-sm wrap-anywhere">
            {outcome.detail}
          </p>
        )}
        {outcome && "value" in outcome && (
          <>
            {outcome.value ? (
              <>
                <Textarea
                  aria-label={m.results}
                  readOnly
                  value={outcome.value.slice(0, previewLimit)}
                  dir="ltr"
                  className="h-40 resize-y font-mono leading-6"
                />
                {outcome.value.length > previewLimit && (
                  <p className="text-sm text-muted-foreground">{m.preview}</p>
                )}
                <ToolCopyButton
                  className="justify-self-start"
                  value={outcome.value}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.copyFailed}
                />
              </>
            ) : (
              (outcome.kind !== "nodes" || !!outcome.count) && (
                <p className="text-sm">{m.emptyValue}</p>
              )
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
