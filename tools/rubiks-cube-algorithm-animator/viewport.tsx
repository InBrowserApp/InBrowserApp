import { useEffect, useId, useRef, useState } from "react"
import type { ExperimentalLeafIndex, TwistyPlayer } from "cubing/twisty"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "@workspace/ui/icons"
import type { Messages } from "./messages"

export type Sequence = { moves: string[]; setup: string[] }
type Viewer = { player: TwistyPlayer; threeD: boolean }
const SPEEDS = [0.25, 0.5, 1, 1.5, 2]

function supports3D() {
  const context = document.createElement("canvas").getContext("webgl2")
  context?.getExtension("WEBGL_lose_context")?.loseContext()
  return context !== null
}

export function CubeViewport({
  sequence,
  messages: m,
}: {
  sequence: Sequence
  messages: Messages
}) {
  const host = useRef<HTMLDivElement>(null)
  const [viewer, setViewer] = useState<Viewer | "failed" | null>(null)
  const [position, setPosition] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const id = useId()
  const player = typeof viewer === "object" ? viewer?.player : undefined
  const total = sequence.moves.length
  const step = Math.min(position, total)
  const progress = m.position
    .replace("{current}", String(step))
    .replace("{total}", String(total))

  useEffect(() => {
    const element = host.current!
    let mounted = true
    let created: TwistyPlayer | undefined

    void import("cubing/twisty")
      .then(({ TwistyPlayer }) => {
        if (!mounted) return
        const threeD = supports3D()
        created = new TwistyPlayer({
          puzzle: "3x3x3",
          visualization: threeD ? "3D" : "2D",
          controlPanel: "none",
          background: "none",
          backView: "none",
          hintFacelets: "none",
          viewerLink: "none",
        })
        created.indexer = "tree"
        element.append(created)
        setViewer({ player: created, threeD })
      })
      .catch(() => {
        if (mounted) setViewer("failed")
      })

    return () => {
      mounted = false
      created?.pause()
      created?.remove()
    }
  }, [])

  useEffect(() => {
    if (!player) return
    const { currentMoveInfo, playingInfo } = player.experimentalModel
    const trackMove: Parameters<typeof currentMoveInfo.addFreshListener>[0] = (
      info
    ) => setPosition(info.patternIndex + info.movesFinishing.length)
    const trackPlaying: Parameters<typeof playingInfo.addFreshListener>[0] = (
      info
    ) => setPlaying(info.playing)
    currentMoveInfo.addFreshListener(trackMove)
    playingInfo.addFreshListener(trackPlaying)
    return () => {
      currentMoveInfo.removeFreshListener(trackMove)
      playingInfo.removeFreshListener(trackPlaying)
    }
  }, [player])

  useEffect(() => {
    if (!player) return
    player.experimentalSetupAlg = sequence.setup.join(" ")
    player.alg = sequence.moves.join(" ")
    player.jumpToStart({ flash: false })
  }, [player, sequence])

  useEffect(() => {
    if (player) player.tempoScale = speed
  }, [player, speed])

  function playPause() {
    if (!player) return
    if (playing) {
      player.pause()
      return
    }
    if (step === total) player.jumpToStart({ flash: false })
    player.play()
  }

  function animateMove(direction: 1 | -1) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void seek(step + direction)
      return
    }
    player?.controller.animationController.play({
      direction,
      untilBoundary: "move",
      autoSkipToOtherEndIfStartingAtBoundary: false,
    })
  }

  async function seek(next: number) {
    if (!player) return
    player.pause()
    if (next === 0) {
      player.jumpToStart({ flash: false })
    } else if (next === total) {
      player.jumpToEnd({ flash: false })
    } else {
      const index = await player.experimentalModel.indexer.get()
      player.timestamp = index.indexToMoveStartTimestamp(
        next as ExperimentalLeafIndex
      )
    }
  }

  return (
    <div className="grid min-w-0 content-start gap-3">
      <div className="relative aspect-4/3 min-h-52 w-full overflow-hidden rounded-xl border bg-linear-to-b from-muted/40 to-muted">
        <div
          ref={host}
          role="img"
          aria-label={m.cube}
          className="size-full [&>twisty-player]:size-full"
        />
        {!player && (
          <p
            role={viewer === "failed" ? "alert" : "status"}
            className="absolute inset-0 grid place-content-center p-4 text-center text-sm text-muted-foreground"
          >
            {viewer === "failed" ? m.loadError : m.loading}
          </p>
        )}
      </div>
      <div className="grid gap-2">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span id={`${id}-position`}>{progress}</span>
          {step > 0 && (
            <code
              dir="ltr"
              className="rounded bg-muted px-1.5 py-0.5 font-semibold text-foreground"
            >
              {sequence.moves[step - 1]}
            </code>
          )}
        </div>
        <input
          dir="ltr"
          type="range"
          className="h-6 w-full cursor-pointer accent-primary disabled:cursor-default"
          aria-labelledby={`${id}-position`}
          aria-valuetext={progress}
          min={0}
          max={Math.max(total, 1)}
          value={step}
          disabled={!player || total === 0}
          onChange={(event) => void seek(event.currentTarget.valueAsNumber)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div dir="ltr" className="flex flex-wrap items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={m.restart}
              title={m.restart}
              disabled={!player || total === 0}
              onClick={() => player?.jumpToStart({ flash: false })}
            >
              <RotateCcw aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={m.previous}
              title={m.previous}
              disabled={!player || playing || step === 0}
              onClick={() => animateMove(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button
              type="button"
              className="h-10"
              disabled={!player || total === 0}
              onClick={playPause}
            >
              {playing ? (
                <Pause aria-hidden="true" />
              ) : (
                <Play aria-hidden="true" />
              )}
              <span dir="auto">{playing ? m.pause : m.play}</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-10"
              aria-label={m.next}
              title={m.next}
              disabled={!player || playing || step === total}
              onClick={() => animateMove(1)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs" htmlFor={`${id}-speed`}>
              {m.speed}
            </Label>
            <select
              id={`${id}-speed`}
              dir="ltr"
              className="h-10 rounded-md border bg-background px-2 text-sm"
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
            >
              {SPEEDS.map((value) => (
                <option key={value} value={value}>
                  {value}×
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {viewer && viewer !== "failed" && viewer.threeD && (
        <p className="text-xs text-muted-foreground">{m.dragHint}</p>
      )}
    </div>
  )
}
