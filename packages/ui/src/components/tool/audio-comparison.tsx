import { useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"

export function AudioComparison({
  file,
  output,
  suffix,
  messages: m,
}: {
  file: File
  output: Blob
  suffix: string
  messages: {
    original: string
    adjusted: string
    download: string
    noPreview: string
  }
}) {
  const original = useObjectUrl(file)
  const adjusted = useObjectUrl(output)
  const [failed, setFailed] = useState(false)
  const source = useRef<HTMLAudioElement>(null)
  const target = useRef<HTMLAudioElement>(null)
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          {(
            [
              ["original", original, source, target],
              ["adjusted", adjusted, target, source],
            ] as const
          ).map(([key, url, player, other]) => {
            return (
              <div className="grid min-w-0 content-start gap-2" key={key}>
                <h2 className="text-sm font-semibold">{m[key]}</h2>
                {key === "original" && failed ? (
                  <p className="text-sm text-muted-foreground">{m.noPreview}</p>
                ) : (
                  /* oxlint-disable-next-line jsx-a11y/media-has-caption -- Plays a local recording supplied by the user. */
                  <audio
                    className="h-11 w-full min-w-0"
                    controls
                    preload="metadata"
                    aria-label={m[key]}
                    ref={player}
                    src={url ?? undefined}
                    onPlay={() => other.current?.pause()}
                    onError={() => key === "original" && setFailed(true)}
                  />
                )}
              </div>
            )
          })}
        </div>
        <Button
          asChild
          className="h-auto min-h-11 w-full whitespace-normal sm:w-fit"
        >
          <a
            href={adjusted ?? undefined}
            download={`${file.name.replace(/\.[^.]+$/, "")}-${suffix}.wav`}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download}
          </a>
        </Button>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
