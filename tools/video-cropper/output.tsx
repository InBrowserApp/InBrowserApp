import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import type englishMessages from "./messages/en.json"

export function Output({
  url,
  messages: m,
}: {
  url: string
  messages: typeof englishMessages
}) {
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <span role="status" className="text-sm font-medium">
          {m.ready}
        </span>
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- The app previews the user’s video. */}
        <video
          src={url}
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
