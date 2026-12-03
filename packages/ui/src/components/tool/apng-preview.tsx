import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Play, Square } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { ToolPanelCard, ToolPanelCardContent } from "./tool-panel-card"

export function ApngPreview({
  animation,
  poster,
  labels,
}: {
  animation: Blob
  poster: Blob
  labels: { preview: string; play: string; showFirstFrame: string }
}) {
  const [playingPoster, setPlayingPoster] = useState<Blob | null>(null)
  const playing = playingPoster === poster
  const src = useObjectUrl(playing ? animation : poster)

  return (
    <ToolPanelCard className="h-fit">
      <ToolPanelCardContent className="gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{labels.preview}</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="min-h-10"
            onClick={() => setPlayingPoster(playing ? null : poster)}
          >
            {playing ? (
              <Square aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
            {playing ? labels.showFirstFrame : labels.play}
          </Button>
        </div>
        <div className="grid h-56 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden rounded-md border bg-[repeating-conic-gradient(var(--muted)_0%_25%,var(--background)_0%_50%)] bg-size-[20px_20px] p-3 sm:h-68">
          {src && (
            <img
              src={src}
              alt={labels.preview}
              className="max-h-full max-w-full object-contain"
            />
          )}
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
