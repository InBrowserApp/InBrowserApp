import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer, Upload } from "@workspace/ui/icons"

import { dateOf, type DateOrder, type Message } from "./core/transcript"
import type English from "./messages/en.json"

export function ChatActions({
  busy,
  replace,
  print,
  matched,
  order,
  messages,
}: {
  busy: boolean
  replace: () => void
  print: () => void
  matched: readonly Message[]
  order: DateOrder
  messages: typeof English
}) {
  return (
    <div className="flex w-full flex-wrap gap-2 sm:w-auto">
      <Button type="button" variant="outline" onClick={replace} disabled={busy}>
        <Upload aria-hidden="true" data-icon="inline-start" />
        {messages.replace}
      </Button>
      <ToolCopyButton
        value={() =>
          matched
            .map((entry) => {
              const head = [dateOf(entry, order), entry.time, entry.sender]
                .filter(Boolean)
                .join(" ")
              return `${head} — ${entry.text}`
            })
            .join("\n\n")
        }
        copyLabel={messages.copyText}
        copiedLabel={messages.copiedText}
        failedLabel={messages.copyTextFailed}
        disabled={!matched.length}
      />
      <Button type="button" onClick={print} disabled={!matched.length}>
        <Printer aria-hidden="true" data-icon="inline-start" />
        {messages.print}
      </Button>
    </div>
  )
}
