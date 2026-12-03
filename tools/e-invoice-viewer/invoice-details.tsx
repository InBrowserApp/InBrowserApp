import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import type { Building2 } from "@workspace/ui/icons"

import type { Party } from "@workspace/e-invoice"
import type English from "./messages/en.json"

export function CopyField({
  label,
  value,
  messages,
}: {
  label: string
  value: string
  messages: typeof English
}) {
  return (
    <ToolCopyButton
      value={value}
      size="icon-sm"
      ariaLabel={`${messages.copyText} · ${label}`}
      copyLabel={messages.copyText}
      copiedLabel={messages.copiedText}
      failedLabel={messages.copyTextFailed}
    />
  )
}

export function PartyDetails({
  party,
  title,
  vatLabel,
  icon: Icon,
}: {
  party: Party
  title: string
  vatLabel: string
  icon: typeof Building2
}) {
  return (
    <section className="min-w-0 space-y-2 rounded-lg border bg-card p-4">
      <h3 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        {title}
      </h3>
      {party.name && (
        <p dir="auto" className="font-semibold wrap-anywhere">
          {party.name}
        </p>
      )}
      <div className="space-y-0.5 text-sm text-muted-foreground">
        {party.address.map((line, index) => (
          <p dir="auto" key={index} className="wrap-anywhere">
            {line}
          </p>
        ))}
        {party.vatId && (
          <p className="wrap-anywhere">
            {vatLabel} <bdi>{party.vatId}</bdi>
          </p>
        )}
      </div>
    </section>
  )
}
