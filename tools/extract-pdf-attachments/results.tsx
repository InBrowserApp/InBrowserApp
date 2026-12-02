import { useId } from "react"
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
  downloadAll,
  lang,
  messages: m,
}: {
  items: Attachment[]
  busy: boolean
  downloadAll: () => void
  lang: string
  messages: Messages
}) {
  const heading = useId()
  const numbers = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const list = new Intl.ListFormat(lang, { type: "conjunction" })

  return (
    <ToolPanelCard aria-labelledby={heading}>
      <ToolPanelCardContent padding="none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <h2 id={heading} className="font-semibold">
            {m.attachments.replace("{count}", numbers.format(items.length))}
          </h2>
          <Button
            type="button"
            disabled={busy}
            onClick={downloadAll}
            className="min-h-11 max-w-full whitespace-normal"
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
                className="flex min-w-0 items-center gap-3 p-4"
              >
                <Icon
                  className="size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="font-medium wrap-anywhere">
                    <bdi>{file.name}</bdi>
                  </p>
                  {description && (
                    <p
                      className="text-sm wrap-anywhere text-muted-foreground"
                      dir="auto"
                    >
                      {description}
                    </p>
                  )}
                  <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-muted-foreground">
                    <bdi>{sizeLabel(file.size, numbers)}</bdi>
                    {source.map((location) => (
                      <span key={location}>{location}</span>
                    ))}
                  </p>
                </div>
                <Button
                  variant="outline"
                  type="button"
                  className="min-h-11 shrink-0 max-sm:w-11 max-sm:px-0"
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
