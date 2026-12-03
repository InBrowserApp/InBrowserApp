import { CopyImageButton } from "@workspace/ui/components/tool/copy-image-button"
import { useEffect, useRef } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Download, ImageIcon } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import type { Dimensions } from "../core/document"
import type { Messages } from "../messages"

export type Preview = Dimensions & { blob: Blob }

export function PreviewPanel({
  image,
  fileName,
  lang,
  messages,
}: {
  image?: Preview
  fileName?: string
  lang: string
  messages: Messages
}) {
  const title = useRef<HTMLHeadingElement>(null)
  const imageUrl = useObjectUrl(image?.blob ?? null)
  useEffect(() => {
    if (image) title.current?.focus()
  }, [image])

  const number = new Intl.NumberFormat(lang)
  const label = image
    ? messages.imageSize
        .replace("{width}", number.format(image.width))
        .replace("{height}", number.format(image.height))
    : ""

  return (
    <ToolPanelCard className="min-w-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
        <h2
          ref={title}
          tabIndex={-1}
          className="flex items-center gap-2 text-base font-medium outline-none"
        >
          <ImageIcon
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          {messages.result}
        </h2>
        {image && (
          <span className="text-xs text-muted-foreground">
            <bdi dir="ltr">{label}</bdi>
          </span>
        )}
      </CardHeader>
      <ToolPanelCardContent>
        {image && imageUrl ? (
          <div className="flex min-h-44 items-center justify-center overflow-hidden rounded-lg border bg-muted">
            <img
              src={imageUrl}
              width={image.width}
              height={image.height}
              alt={messages.resultAlt}
              className="max-h-[32rem] max-w-full object-contain"
            />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{messages.empty}</p>
        )}
      </ToolPanelCardContent>
      {image && (
        <ToolPanelCardFooter className="flex-wrap gap-2 border-t py-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              const base = fileName?.replace(/\.[^.]+$/, "") || "html-image"
              downloadBlob(image.blob, `${base}.png`)
            }}
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {messages.download}
          </Button>
          <CopyImageButton image={image.blob} messages={messages} />
        </ToolPanelCardFooter>
      )}
    </ToolPanelCard>
  )
}
