import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ChevronDown, FileText, Link2 } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import {
  buildCampaignUrl,
  emptyCampaign,
  extraFields,
  parameterNames,
  primaryFields,
} from "./core/build"

import type { Campaign, Field } from "./core/build"
import type { Messages } from "./messages"

const demoUrl = "https://example.com/shop?category=shoes#featured"
const demoFields = {
  ...emptyCampaign,
  source: "newsletter",
  medium: "email",
  campaign: "spring_launch",
}
const fieldStyle = "grid min-w-0 gap-1.5 text-sm font-medium"

export default function UtmLinkBuilder({ messages }: { messages: Messages }) {
  const [destination, setDestination] = useState("")
  const [campaign, setCampaign] = useState<Campaign>(emptyCampaign)
  const hint = useId()
  const result = buildCampaignUrl(destination, campaign)

  function tagField(field: Field) {
    return (
      <label key={field} className={fieldStyle}>
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {messages[field]}
          <code dir="ltr" className="text-xs font-normal text-muted-foreground">
            {parameterNames[field]}
          </code>
        </span>
        <Input
          dir="auto"
          value={campaign[field]}
          aria-describedby={hint}
          onChange={(event) => {
            const value = event.currentTarget.value
            setCampaign((previous) => ({ ...previous, [field]: value }))
          }}
        />
      </label>
    )
  }

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <ToolPanelCard className="min-w-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <Link2
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.settings}
          </h2>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setDestination(demoUrl)
              setCampaign(demoFields)
            }}
          >
            <FileText aria-hidden="true" data-icon="inline-start" />
            {messages.sample}
          </Button>
        </CardHeader>
        <ToolPanelCardContent className="gap-4">
          <label className={fieldStyle}>
            {messages.destination}
            <Input
              dir="ltr"
              type="url"
              value={destination}
              placeholder="https://example.com/"
              aria-invalid={result.status === "badUrl"}
              onChange={(event) => setDestination(event.currentTarget.value)}
            />
          </label>
          {primaryFields.map(tagField)}
          <p id={hint} className="text-sm text-muted-foreground">
            {messages.fieldHint}
          </p>
          <details className="group border-t pt-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              {messages.optional}
              <ChevronDown
                aria-hidden="true"
                className="size-4 text-muted-foreground group-open:rotate-180"
              />
            </summary>
            <div className="mt-3 grid gap-3">{extraFields.map(tagField)}</div>
          </details>
        </ToolPanelCardContent>
      </ToolPanelCard>

      <ToolPanelCard className="min-w-0 lg:h-fit lg:self-start">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <h2 className="flex items-center gap-2 text-base font-medium">
            <Link2
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            {messages.result}
          </h2>
          <ToolCopyButton
            value={result.status === "ok" ? result.url : ""}
            copyLabel={messages.copy}
            copiedLabel={messages.copied}
          />
        </CardHeader>
        <ToolPanelCardContent>
          {result.status === "ok" ? (
            <Textarea
              dir="ltr"
              readOnly
              rows={4}
              value={result.url}
              aria-label={messages.result}
              className="field-sizing-fixed resize-none bg-muted/25 font-mono text-sm leading-6"
            />
          ) : (
            <p
              role="status"
              className={cn(
                "text-sm",
                result.status === "badUrl"
                  ? "text-destructive"
                  : "text-muted-foreground"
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
