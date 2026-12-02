import { useEffect, useId, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  Plus,
  Square,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  chordsFor,
  example,
  moveChord,
  progressionMidi,
  restoreProgression,
  type Progression,
} from "./core/progression"
import { playProgression } from "./playback"
import { Settings } from "./settings"
import type English from "./messages/en.json"

const draftKey = "inbrowser.chord-progression-builder.v1"
const buttonClass = "h-auto min-h-10 max-w-full whitespace-normal"

export default function ChordProgressionBuilder({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const id = useId()
  const [history, setHistory] = useState([example])
  const progression = history.at(-1)!
  const [hydrated, setHydrated] = useState(false)
  const [selection, setSelection] = useState<number | null>(null)
  const [playhead, setPlayhead] = useState<number | "starting" | null>(null)
  const [error, setError] = useState(false)
  const playback = useRef<AbortController | null>(null)
  const playing = playhead !== null
  const TransportIcon = playing ? Square : Play

  useEffect(() => {
    try {
      const saved = restoreProgression(localStorage.getItem(draftKey) ?? "")
      if (saved) setHistory([saved])
    } catch {
      // Browser storage is optional.
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(draftKey, JSON.stringify(progression))
    } catch {
      // The user can still copy or download the current progression.
    }
  }, [hydrated, progression])

  useEffect(() => () => playback.current?.abort(), [])

  function stop() {
    playback.current?.abort()
    playback.current = null
    setPlayhead(null)
  }

  async function play() {
    if (playback.current) return
    const run = new AbortController()
    setError(false)
    try {
      const context = new AudioContext()
      playback.current = run
      run.signal.addEventListener("abort", () => void context.close(), {
        once: true,
      })
      setPlayhead("starting")
      await playProgression(context, progression, run.signal, setPlayhead, stop)
    } catch {
      if (run.signal.aborted) return
      stop()
      setError(true)
    }
  }

  function change(changes: Partial<Progression>) {
    if (playback.current) stop()
    setHistory((past) => [...past.slice(-99), { ...past.at(-1)!, ...changes }])
  }

  function move(index: number) {
    change({ degrees: moveChord(progression.degrees, selection!, index) })
    setSelection(index)
  }

  function undo() {
    if (playback.current) stop()
    setHistory((past) => past.slice(0, -1))
    setSelection(null)
  }

  const palette = chordsFor(progression.root, progression.mode)
  const chords = progression.degrees.map((degree) => palette[degree]!)
  const text = chords.map((chord) => chord.name).join(" – ")

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="min-w-0 gap-4 px-3 sm:px-5">
        <Settings
          value={progression}
          change={change}
          messages={m}
          language={language}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            className={buttonClass}
            disabled={!hydrated || !chords.length}
            onClick={playing ? stop : () => void play()}
          >
            <TransportIcon aria-hidden="true" data-icon="inline-start" />
            {playing ? m.stop : m.play}
          </Button>
          <label className="flex min-h-10 cursor-pointer items-center gap-2 px-1 text-sm font-medium">
            <input
              className="size-4 accent-primary"
              type="checkbox"
              checked={progression.loop}
              onChange={(event) =>
                change({ loop: event.currentTarget.checked })
              }
            />
            {m.loop}
          </label>
          <Button
            type="button"
            className={buttonClass}
            variant="ghost"
            disabled={history.length === 1}
            onClick={undo}
          >
            <Undo2 aria-hidden="true" data-icon="inline-start" />
            {m.undo}
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m.audioError}
          </p>
        )}

        <section
          aria-labelledby={id + "-palette"}
          className="grid min-w-0 gap-2"
        >
          <h2 id={id + "-palette"} className="text-sm font-semibold">
            {m.add}
          </h2>
          <div className="flex flex-wrap gap-1.5" dir="ltr">
            {palette.map((chord, degree) => (
              <Button
                key={degree}
                type="button"
                variant="outline"
                className="h-auto min-h-11 min-w-[4.1rem] px-2.5"
                aria-label={m.addChord.replace("{chord}", chord.name)}
                onClick={() => {
                  change({ degrees: [...progression.degrees, degree] })
                  setSelection(chords.length)
                }}
              >
                <Plus aria-hidden="true" data-icon="inline-start" />
                <span className="grid justify-items-start">
                  <span
                    className="font-mono text-xs text-muted-foreground"
                    aria-hidden="true"
                  >
                    {chord.degree}
                  </span>
                  <span className="font-semibold">{chord.name}</span>
                </span>
              </Button>
            ))}
          </div>
        </section>

        <section
          aria-labelledby={id + "-sequence"}
          className="grid min-w-0 gap-2 rounded-lg border bg-background p-3"
        >
          <h2 id={id + "-sequence"} className="text-sm font-semibold">
            {m.progression}
          </h2>
          {chords.length === 0 ? (
            <p className="py-3 text-sm text-muted-foreground">{m.empty}</p>
          ) : (
            <ol dir="ltr" className="flex min-w-0 flex-wrap gap-2">
              {chords.map((chord, index) => (
                <li key={index}>
                  <Button
                    type="button"
                    variant={playhead === index ? "default" : "secondary"}
                    className="h-14 min-w-16 flex-col gap-0 border border-transparent text-base aria-pressed:border-ring"
                    aria-pressed={selection === index}
                    aria-current={playhead === index ? "step" : undefined}
                    onClick={() => setSelection(index)}
                  >
                    <span className="font-semibold">{chord.name}</span>
                    <span className="font-mono text-xs opacity-75">
                      {chord.degree}
                    </span>
                  </Button>
                </li>
              ))}
            </ol>
          )}
          {selection !== null && (
            <div className="flex flex-wrap gap-1.5 border-t pt-2">
              <Button
                variant="ghost"
                type="button"
                className={buttonClass}
                disabled={selection === 0}
                onClick={() => move(selection - 1)}
              >
                <ChevronLeft aria-hidden="true" data-icon="inline-start" />
                {m.moveEarlier}
              </Button>
              <Button
                variant="ghost"
                type="button"
                className={buttonClass}
                disabled={selection === chords.length - 1}
                onClick={() => move(selection + 1)}
              >
                <ChevronRight aria-hidden="true" data-icon="inline-start" />
                {m.moveLater}
              </Button>
              <Button
                variant="ghost"
                type="button"
                className={buttonClass}
                onClick={() => {
                  change({
                    degrees: progression.degrees.filter(
                      (_, index) => index !== selection
                    ),
                  })
                  setSelection(null)
                }}
              >
                <Trash2 aria-hidden="true" data-icon="inline-start" />
                {m.remove}
              </Button>
            </div>
          )}
        </section>

        <div className="flex flex-wrap gap-2">
          <ToolCopyButton
            size="default"
            className={buttonClass}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyError}
          />
          <Button
            variant="outline"
            type="button"
            className={buttonClass}
            disabled={!chords.length}
            onClick={() =>
              downloadBlob(
                new Blob([progressionMidi(progression)], {
                  type: "audio/midi",
                }),
                "chord-progression.mid"
              )
            }
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.download}
          </Button>
          <Button
            variant="ghost"
            type="button"
            className={buttonClass}
            disabled={!chords.length}
            onClick={() => {
              change({ degrees: [] })
              setSelection(null)
            }}
          >
            <Trash2 aria-hidden="true" data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
