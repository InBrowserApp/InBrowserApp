import { useEffect, useRef } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Braces, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { byteSizes, outputFile, type Format } from "../core/formats"
import type { Messages } from "../messages"

export function ResultPanel({
  source,
  output,
  format,
  sourceName,
  lang,
  messages,
}: {
  source: string
  output?: string
  format: Format
  sourceName?: string
  lang: string
  messages: Messages
}) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (output !== undefined) titleRef.current?.focus()
  }, [output])

  const size = output === undefined ? undefined : byteSizes(source, output)
  const number = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  const bytes = (value: number) =>
    messages.bytes.replace("{size}", number.format(value))

  function download() {
    if (output === undefined) return
    const { name, mime } = outputFile(format, sourceName)
    downloadBlob(new Blob([output], { type: `${mime};charset=utf-8` }), name)
  }

  return (
    <ToolPanelCard className="min-w-0">
      <CardHeader className="border-b pb-4">
        <h2
          ref={titleRef}
          tabIndex={-1}
          className="flex items-center gap-2 text-base font-medium outline-none"
        >
          <Braces aria-hidden="true" className="size-4 text-muted-foreground" />
          {messages.output}
        </h2>
      </CardHeader>
      <ToolPanelCardContent className="gap-4">
        {size && output !== undefined ? (
          <>
            <dl className="grid grid-cols-3 divide-x divide-border rounded-md border">
              {[
                [messages.originalSize, bytes(size.original)],
                [messages.minifiedSize, bytes(size.minified)],
                [messages.reduction, percent.format(size.reduction)],
              ].map(([label, value]) => (
                <div key={label} className="min-w-0 px-2.5 py-2">
                  <dt className="text-xs wrap-anywhere text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium wrap-anywhere tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <Textarea
              readOnly
              value={output}
              dir="ltr"
              wrap="off"
              aria-label={messages.output}
              className="[field-sizing:fixed] h-48 resize-y overflow-x-auto font-mono"
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.empty}</p>
        )}
      </ToolPanelCardContent>
      {output !== undefined && (
        <ToolPanelCardFooter className="flex flex-wrap gap-2 border-t py-3">
          <ToolCopyButton
            value={output}
            copyLabel={messages.copy}
            copiedLabel={messages.copied}
          />
          <Button type="button" variant="ghost" size="sm" onClick={download}>
            <Download aria-hidden="true" data-icon="inline-start" />
            {messages.download}
          </Button>
        </ToolPanelCardFooter>
      )}
    </ToolPanelCard>
  )
}
