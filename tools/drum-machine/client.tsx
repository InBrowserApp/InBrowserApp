import { useEffect, useId, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, Play, RotateCcw, Square, Trash2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { createDrumAudio } from "./audio"
import {
  defaultTempo,
  drums,
  emptyPattern,
  examplePattern,
  maxTempo,
  minTempo,
  readTempo,
  toggleStep,
  writeDrumMidi,
  type Drum,
} from "./core/pattern"
import { DrumGrid } from "./grid"
import { DrumNotation } from "./notation"

import type English from "./messages/en.json"

type Run = { stop?: () => void }

export default function DrumMachine({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const id = useId()
  const [hydrated, setHydrated] = useState(false)
  const [pattern, setPattern] = useState(examplePattern)
  const [tempo, setTempo] = useState(defaultTempo)
  const [tempoText, setTempoText] = useState(String(defaultTempo))
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const audio = useRef<ReturnType<typeof createDrumAudio> | null>(null)
  const player = useRef<Run | null>(null)
  const settings = useRef({ pattern, tempo })
  const hasNotes = drums.some((drum) => pattern[drum].some(Boolean))

  useEffect(() => setHydrated(true), [])
  useEffect(() => {
    settings.current = { pattern, tempo }
  }, [pattern, tempo])
  useEffect(
    () => () => {
      player.current?.stop?.()
      player.current = null
      audio.current?.close()
      audio.current = null
    },
    []
  )

  function stop() {
    player.current?.stop?.()
    player.current = null
    setActiveStep(null)
    setPlaying(false)
  }

  async function play() {
    if (player.current) return
    setError(false)
    setPlaying(true)
    const run: Run = {}
    player.current = run
    try {
      const engine = (audio.current ??= createDrumAudio())
      await engine.resume()
      if (player.current === run)
        run.stop = engine.loop(() => settings.current, setActiveStep)
    } catch {
      if (player.current !== run) return
      stop()
      setError(true)
    }
  }

  async function audition(drum: Drum) {
    let engine = audio.current
    try {
      engine = audio.current ??= createDrumAudio()
      await engine.resume()
      if (audio.current === engine && !player.current) {
        engine.audition(drum)
        setError(false)
      }
    } catch {
      if (audio.current === engine && !player.current) setError(true)
    }
  }

  function toggle(drum: Drum, step: number) {
    const next = toggleStep(pattern, drum, step)
    setPattern(next)
    if (!player.current && next[drum][step]) void audition(drum)
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4 px-3 sm:px-4">
        <div className="flex flex-wrap items-end gap-3">
          <Button
            type="button"
            className="h-auto min-h-11 max-w-full text-start whitespace-normal"
            disabled={!hydrated}
            onClick={playing ? stop : () => void play()}
          >
            {playing ? (
              <Square aria-hidden="true" data-icon="inline-start" />
            ) : (
              <Play aria-hidden="true" data-icon="inline-start" />
            )}
            <span className="inline-grid">
              <span
                aria-hidden={playing}
                className="col-start-1 row-start-1 aria-hidden:invisible"
              >
                {m.play}
              </span>
              <span
                aria-hidden={!playing}
                className="col-start-1 row-start-1 aria-hidden:invisible"
              >
                {m.stop}
              </span>
            </span>
          </Button>
          <div className="space-y-1.5">
            <Label htmlFor={`${id}-tempo`}>{m.tempo}</Label>
            <Input
              id={`${id}-tempo`}
              type="number"
              inputMode="numeric"
              step={1}
              min={minTempo}
              max={maxTempo}
              dir="ltr"
              className="h-11 w-24"
              value={tempoText}
              disabled={!hydrated}
              onChange={(event) => {
                const value = event.currentTarget.value
                setTempoText(value)
                setTempo(readTempo(value, tempo))
              }}
              onBlur={() => setTempoText(String(tempo))}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur()
              }}
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m.soundError}
          </p>
        )}
        <DrumGrid
          pattern={pattern}
          activeStep={activeStep}
          enabled={hydrated}
          language={language}
          messages={m}
          toggle={toggle}
        />

        <div className="flex flex-wrap gap-2 border-t pt-3">
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-10 text-start whitespace-normal"
            disabled={!hydrated || !hasNotes}
            onClick={() =>
              downloadBlob(
                new Blob([writeDrumMidi(pattern, tempo)], {
                  type: "audio/midi",
                }),
                "drum-pattern.mid"
              )
            }
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.download}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-auto min-h-10 text-start whitespace-normal"
            disabled={!hydrated}
            onClick={() => setPattern(examplePattern())}
          >
            <RotateCcw aria-hidden="true" data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-auto min-h-10 text-start whitespace-normal"
            disabled={!hydrated || !hasNotes}
            onClick={() => setPattern(emptyPattern())}
          >
            <Trash2 aria-hidden="true" data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
        <DrumNotation
          pattern={pattern}
          tempo={tempo}
          canDownload={hydrated && hasNotes}
          language={language}
          messages={m}
        />
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
