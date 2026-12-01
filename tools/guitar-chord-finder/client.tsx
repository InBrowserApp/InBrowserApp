import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Volume2 } from "@workspace/ui/icons"
import ChordDiagram from "./diagram"
import {
  chordSymbol,
  commonChords,
  getPitches,
  getShapes,
  qualities,
  roots,
  type Chord,
  type Quality,
  type Shape,
} from "./core/chords"
import { createStrum } from "./strum"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export default function GuitarChordFinder({
  messages,
}: {
  messages: Messages
}) {
  const id = useId()
  const [chord, setChord] = useState<Chord>({ root: 0, quality: "major" })
  const [audioError, setAudioError] = useState(false)
  const audio = useRef<AudioContext | null>(null)
  const playback = useRef<AudioBufferSourceNode | null>(null)
  const symbol = chordSymbol(chord)

  useEffect(
    () => () => {
      const current = audio.current
      audio.current = null
      playback.current = null
      void current?.close()
    },
    []
  )

  async function strum(shape: Shape) {
    try {
      const context = (audio.current ??= new AudioContext())
      await context.resume()
      if (audio.current !== context) return
      playback.current?.stop()
      const source = createStrum(context, getPitches(shape))
      source.addEventListener(
        "ended",
        () => {
          if (playback.current === source) playback.current = null
        },
        { once: true }
      )
      source.start()
      playback.current = source
      setAudioError(false)
    } catch {
      setAudioError(true)
    }
  }

  return (
    <div className="space-y-5">
      <div className="space-y-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-3 sm:max-w-md">
          <label
            className="grid min-w-0 gap-1.5 text-sm font-medium"
            htmlFor={id + "-root"}
          >
            {messages.root}
            <select
              id={id + "-root"}
              dir="ltr"
              className={selectClass}
              value={chord.root}
              onChange={(event) =>
                setChord({ ...chord, root: Number(event.target.value) })
              }
            >
              {roots.map((root, index) => (
                <option key={root} value={index}>
                  {root}
                </option>
              ))}
            </select>
          </label>
          <label
            className="grid min-w-0 gap-1.5 text-sm font-medium"
            htmlFor={id + "-quality"}
          >
            {messages.quality}
            <select
              id={id + "-quality"}
              className={selectClass}
              value={chord.quality}
              onChange={(event) =>
                setChord({ ...chord, quality: event.target.value as Quality })
              }
            >
              {qualities.map((quality) => (
                <option key={quality} value={quality}>
                  {messages[quality]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-2"
          role="group"
          aria-label={messages.common}
        >
          <span className="text-sm text-muted-foreground">
            {messages.common}
          </span>
          <div className="flex flex-wrap gap-1.5" dir="ltr">
            {commonChords.map((choice) => {
              const name = chordSymbol(choice)
              const selected = name === symbol
              return (
                <Button
                  key={name}
                  type="button"
                  size="sm"
                  className="min-h-9 min-w-9 sm:min-h-7 sm:min-w-7"
                  variant={selected ? "secondary" : "outline"}
                  aria-pressed={selected}
                  onClick={() => setChord(choice)}
                >
                  {name}
                </Button>
              )
            })}
          </div>
        </div>
      </div>

      <section aria-label={symbol} className="space-y-3">
        <h2
          className="text-2xl font-semibold tracking-tight"
          aria-live="polite"
        >
          <bdi>{symbol}</bdi>
        </h2>
        <ul className="grid gap-3 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {getShapes(chord).map((shape, index) => {
            const position = messages.position.replace(
              "{number}",
              String(index + 1)
            )
            return (
              <li
                key={shape.frets.join(",") + "|" + shape.baseFret}
                className="min-w-0 rounded-xl border bg-card p-3 sm:p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1.5 text-sm">
                  <span className="font-medium">{position}</span>
                  <span className="text-muted-foreground">
                    {messages.fret.replace("{fret}", String(shape.baseFret))}
                  </span>
                </div>
                <ChordDiagram shape={shape} messages={messages} />
                <Button
                  type="button"
                  variant="outline"
                  className="h-auto min-h-9 w-full whitespace-normal"
                  aria-label={`${messages.strum} · ${symbol} · ${position}`}
                  onClick={() => void strum(shape)}
                >
                  <Volume2 aria-hidden="true" />
                  {messages.strum}
                </Button>
              </li>
            )
          })}
        </ul>
        {audioError && (
          <p role="status" className="text-sm text-destructive">
            {messages.audioError}
          </p>
        )}
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          {[
            ["○", messages.open],
            ["×", messages.muted],
            ["1–4", messages.finger],
            ["━", messages.barre],
          ].map(([mark, label]) => (
            <li key={mark} className="flex items-baseline gap-1.5">
              <bdi aria-hidden="true" className="font-semibold text-foreground">
                {mark}
              </bdi>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
