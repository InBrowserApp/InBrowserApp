import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type englishMessages from "./messages/en.json"

export function Output({
  blob,
  filename,
  messages: m,
}: {
  blob: Blob
  filename: string
  messages: typeof englishMessages
}) {
  const url = useObjectUrl(blob)
  const stem = filename.replace(/\.[^.]+$/, "") || "video"
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span role="status" className="text-sm font-medium">
            {m.ready}
          </span>
          {url && (
            <Button asChild className="min-h-11 w-full sm:w-auto">
              <a href={url} download={`${stem}-cropped.mp4`}>
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.download}
              </a>
            </Button>
          )}
        </div>
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- The app previews the user’s video. */}
        <video
          src={url ?? undefined}
          controls
          playsInline
          preload="metadata"
          aria-label={m.outputPreview}
          className="max-h-[28rem] w-full rounded-lg bg-black"
        />
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
