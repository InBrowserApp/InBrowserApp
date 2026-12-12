import { useEffect, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Slider } from "@workspace/ui/components/ui/slider"
import { Pause, Play, Volume2, VolumeX } from "@workspace/ui/icons"
import type { Messages } from "./types"
import { drawCaption, type Style } from "./draw"
import type { Track } from "./core/captions"

export function CaptionLayer({
  player,
  track,
  style,
}: {
  player: HTMLVideoElement
  track: Track
  style: Style
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    let previous: string | undefined
    function update() {
      const { text } = track.at(player.currentTime)
      if (text === previous) return
      previous = text
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (text) drawCaption(ctx, text, style)
    }
    let frame: number
    function play() {
      cancelAnimationFrame(frame)
      update()
      if (!player.paused) frame = requestAnimationFrame(play)
    }
    play()
    player.addEventListener("play", play)
    player.addEventListener("seeked", update)
    player.addEventListener("timeupdate", update)
    return () => {
      cancelAnimationFrame(frame)
      player.removeEventListener("play", play)
      player.removeEventListener("seeked", update)
      player.removeEventListener("timeupdate", update)
    }
  }, [player, track, style])
  return (
    <canvas
      ref={ref}
      width={player.videoWidth}
      height={player.videoHeight}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  )
}

function clock(seconds: number) {
  const time = Math.floor(seconds)
  return Math.floor(time / 60) + ":" + String(time % 60).padStart(2, "0")
}

export function PlaybackControls({
  player,
  duration,
  messages: m,
  onError,
}: {
  player: HTMLVideoElement
  duration: number
  messages: Messages
  onError: () => void
}) {
  const [playing, setPlaying] = useState(!player.paused)
  const [position, setPosition] = useState(player.currentTime)
  const [muted, setMuted] = useState(player.muted)
  useEffect(() => {
    const update = () => {
      setPlaying(!player.paused)
      setPosition(player.currentTime)
      setMuted(player.muted)
    }
    const events = ["play", "pause", "volumechange", "timeupdate", "seeked"]
    for (const event of events) player.addEventListener(event, update)
    return () => {
      for (const event of events) player.removeEventListener(event, update)
    }
  }, [player])
  const time = clock(position) + " / " + clock(duration)
  return (
    <div className="flex w-full items-center gap-1 border-t bg-background px-1 text-foreground sm:gap-3">
      <DocumentIconButton
        label={playing ? m.pause : m.play}
        onClick={() => {
          if (player.paused)
            void player.play().catch((error: unknown) => {
              if (
                !(error instanceof DOMException && error.name === "AbortError")
              )
                onError()
            })
          else player.pause()
        }}
      >
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </DocumentIconButton>
      <Slider
        dir="ltr"
        min={0}
        max={duration}
        step={0.05}
        value={[Math.min(duration, position)]}
        aria-label={m.seek}
        aria-valuetext={time}
        className="h-10 min-w-0 flex-1"
        onValueChange={([value]) => {
          player.currentTime = value!
          setPosition(value!)
        }}
      />
      <bdi className="text-xs whitespace-nowrap tabular-nums" dir="ltr">
        {time}
      </bdi>
      <DocumentIconButton
        label={muted ? m.unmute : m.mute}
        onClick={() => {
          player.muted = !player.muted
        }}
      >
        {muted ? (
          <VolumeX aria-hidden="true" />
        ) : (
          <Volume2 aria-hidden="true" />
        )}
      </DocumentIconButton>
    </div>
  )
}
