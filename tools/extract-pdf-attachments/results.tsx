import { useEffect, useId, useRef } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, File, FileArchive, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Attachment } from "./attachments"
import type { Messages } from "./types"

function sizeLabel(bytes: number, numbers: Intl.NumberFormat) {
  const index = Math.min(
    3,
    Math.floor(Math.log(Math.max(1, bytes)) / Math.log(1024))
  )
  return `${numbers.format(bytes / 1024 ** index)} ${["B", "KB", "MB", "GB"][index]}`
}

export function AttachmentResults({
  items,
  busy,
  focusHeading,
  downloadAll,
  lang,
  messages: m,
}: {
  items: Attachment[]
  busy: boolean
  focusHeading: boolean
  downloadAll: () => void
  lang: string
  messages: Messages
}) {
  const heading = useId()
  const title = useRef<HTMLHeadingElement>(null)
  const multiple = items.length > 1
  const numbers = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const list = new Intl.ListFormat(lang, { type: "conjunction" })
  useEffect(() => {
    if (focusHeading && document.activeElement === document.body) {
      title.current?.focus()
    }
  }, [focusHeading])

  return (
    <ToolPanelCard aria-labelledby={heading}>
      <ToolPanelCardContent padding="none">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3 sm:gap-3 sm:p-4">
          <h2 ref={title} tabIndex={-1} id={heading} className="font-semibold">
            {m.attachments.replace("{count}", numbers.format(items.length))}
          </h2>
          <Button
            type="button"
            variant={multiple ? "default" : "outline"}
            aria-disabled={busy || undefined}
            onClick={downloadAll}
            className="min-h-11 max-w-full touch-manipulation whitespace-normal aria-disabled:opacity-60"
          >
            {busy ? (
              <LoaderCircle aria-hidden="true" className="animate-spin" />
            ) : (
              <FileArchive aria-hidden="true" />
            )}
            {busy ? m.zipping : m.downloadAll}
          </Button>
          {busy && (
            <span role="status" className="sr-only">
              {m.zipping}
            </span>
          )}
        </div>
        <ul className="divide-y">
          {items.map(({ file, description, document, pages }) => {
            const Icon = /\.zip$/i.test(file.name) ? FileArchive : File
            const place =
              pages.length === 1
                ? m.page.replace("{page}", numbers.format(pages[0]!))
                : pages.length > 1
                  ? m.pages.replace(
                      "{pages}",
                      list.format(pages.map((page) => numbers.format(page)))
                    )
                  : ""
            const source = [document ? m.document : "", place].filter(Boolean)
            return (
              <li
                key={file.name}
                className="flex min-w-0 items-start gap-2 p-3 sm:gap-3 sm:p-4"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="flex items-start gap-2 font-medium">
                    <Icon
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <bdi className="min-w-0 wrap-anywhere">{file.name}</bdi>
                  </p>
                  {description && (
                    <p
                      className="text-sm wrap-anywhere text-muted-foreground"
                      dir="auto"
                    >
                      {description}
                    </p>
                  )}
                  <p className="flex flex-wrap items-baseline gap-x-1.5 text-xs text-muted-foreground">
                    <bdi className="whitespace-nowrap">
                      {sizeLabel(file.size, numbers)}
                    </bdi>
                    {source.map((location) => (
                      <span key={location} className="min-w-0 wrap-anywhere">
                        <span aria-hidden="true" className="me-1.5">
                          ·
                        </span>
                        {location}
                      </span>
                    ))}
                  </p>
                </div>
                <Button
                  variant={multiple ? "outline" : "default"}
                  type="button"
                  className="min-h-11 shrink-0 touch-manipulation max-sm:w-11 max-sm:px-0"
                  aria-label={m.downloadFile.replace("{name}", file.name)}
                  title={m.download}
                  onClick={() => downloadBlob(file, file.name)}
                >
                  <Download aria-hidden="true" />
                  <span className="hidden sm:inline">{m.download}</span>
                </Button>
              </li>
            )
          })}
        </ul>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
