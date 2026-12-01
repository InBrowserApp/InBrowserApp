import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, LoaderCircle, Merge } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { Screenshot } from "../images"
import type { Messages } from "../messages"

function Slice({
  screenshot,
  region,
}: {
  screenshot: Screenshot
  region: { top: number; height: number }
}) {
  const url = useObjectUrl(screenshot.file)
  return (
    <div
      className="relative overflow-hidden"
      style={{ aspectRatio: screenshot.width / region.height }}
    >
      {url && (
        <img
          src={url}
          alt=""
          className="absolute w-full"
          style={{ top: `${(-100 * region.top) / region.height}%` }}
        />
      )}
    </div>
  )
}

export function StitchPreview({
  screenshots,
  regions,
  height,
  exporting,
  failed,
  messages: m,
  lang,
  onExport,
}: {
  screenshots: Screenshot[]
  regions: { top: number; height: number }[]
  height: number
  exporting: boolean
  failed: boolean
  messages: Messages
  lang: string
  onExport: () => void
}) {
  const number = new Intl.NumberFormat(lang)
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-semibold">
            <Merge className="size-4 shrink-0" aria-hidden="true" /> {m.preview}
          </h2>
          <bdo dir="ltr" className="text-sm text-muted-foreground tabular-nums">
            {number.format(screenshots[0]!.width)} × {number.format(height)} px
          </bdo>
        </div>
        <div
          role="region"
          aria-label={m.preview}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The stitched preview scrolls independently.
          tabIndex={0}
          className="max-h-[36rem] overflow-y-auto rounded-md bg-muted/50 p-3 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="mx-auto w-full max-w-100 overflow-hidden rounded-sm bg-white shadow-sm">
            {screenshots.map((screenshot, index) => {
              const region = regions[index]!
              return region.height > 0 ? (
                <Slice
                  key={screenshot.id}
                  screenshot={screenshot}
                  region={region}
                />
              ) : null
            })}
          </div>
        </div>
        <Button
          type="button"
          onClick={onExport}
          disabled={exporting}
          className="h-auto min-h-11 self-start whitespace-normal sm:min-h-9"
        >
          {exporting ? (
            <LoaderCircle
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Download aria-hidden="true" />
          )}
          {exporting ? m.exporting : m.download}
        </Button>
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            {m.exportError}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
