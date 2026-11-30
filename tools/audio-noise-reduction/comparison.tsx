import { useEffect, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"

import type englishMessages from "./messages/en.json"

type Version = "original" | "cleaned"

export function Comparison({
  file,
  output,
  messages: m,
}: {
  file: File
  output: Blob
  messages: typeof englishMessages
}) {
  const [version, setVersion] = useState<Version>("cleaned")
  const [urls, setUrls] = useState<Record<Version, string>>()
  const audio = useRef<HTMLAudioElement>(null)
  const pendingSeek = useRef<{ position: number; playing: boolean }>(null)

  useEffect(() => {
    const original = URL.createObjectURL(file)
    const cleaned = URL.createObjectURL(output)
    setUrls({ original, cleaned })
    return () => {
      URL.revokeObjectURL(original)
      URL.revokeObjectURL(cleaned)
    }
  }, [file, output])

  function show(next: Version) {
    if (next === version) return
    const player = audio.current!
    pendingSeek.current ??= {
      position: player.currentTime,
      playing: !player.paused,
    }
    setVersion(next)
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">{m.listen}</h2>
          <div
            role="group"
            aria-label={m.listen}
            className="flex flex-wrap gap-2"
          >
            {(["original", "cleaned"] as const).map((key) => (
              <Button
                key={key}
                type="button"
                variant={version === key ? "secondary" : "outline"}
                aria-pressed={version === key}
                className="min-h-11 sm:min-h-9"
                onClick={() => show(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t pt-4">
          {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Plays a recording supplied by the user. */}
          <audio
            ref={audio}
            className="h-11 min-w-0 grow basis-52"
            controls
            preload="metadata"
            aria-label={m[version]}
            src={urls?.[version]}
            onLoadedMetadata={(event) => {
              const seek = pendingSeek.current
              if (!seek) return
              pendingSeek.current = null
              const player = event.currentTarget
              player.currentTime = seek.position
              if (seek.playing) void player.play().catch(() => {})
            }}
          />
          <Button asChild className="min-h-11 w-full sm:w-auto">
            <a
              href={urls?.cleaned}
              download={`${file.name.replace(/\.[^.]+$/, "")}-noise-reduced.wav`}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {m.download}
            </a>
          </Button>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
