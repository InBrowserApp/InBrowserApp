import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Check,
  Eye,
  EyeOff,
  Play,
  RefreshCcw,
  Square,
} from "@workspace/ui/icons"
import {
  beats,
  compareRhythms,
  newRhythm,
  tempos,
  toggleHit,
} from "./core/rhythm"
import { queueRhythm } from "./playback"
import { RhythmGrid } from "./rhythm-grid"
import type English from "./messages/en.json"

function closePlayback(playback: { current: AudioContext | null }) {
  const current = playback.current
  playback.current = null
  void current?.close()
}

export default function RhythmDictation({
  language,
  messages: m,
}: {
  language: string
  messages: typeof English
}) {
  const id = useId()
  const playback = useRef<AudioContext | null>(null)
  const [target, setTarget] = useState(() => newRhythm(0))
  const [attempt, setAttempt] = useState(0)
  const [tempo, setTempo] = useState(80)
  const [checked, setChecked] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const numbers = new Intl.NumberFormat(language)
  const matches = checked ? compareRhythms(attempt, target) : undefined
  const correct = matches?.filter(Boolean).length

  useEffect(() => () => closePlayback(playback), [])

  function stop() {
    closePlayback(playback)
    setPlaying(false)
  }

  async function listen() {
    if (playback.current) {
      stop()
      return
    }
    setAudioError(false)
    let run: AudioContext | undefined
    try {
      run = new AudioContext()
      playback.current = run
      setPlaying(true)
      await run.resume()
      if (playback.current !== run) return
      queueRhythm(run, target, tempo, () => {
        if (playback.current === run) stop()
      })
    } catch {
      if (run && playback.current !== run) return
      stop()
      setAudioError(true)
    }
  }

  function nextRhythm() {
    stop()
    setTarget(newRhythm(target))
    setAttempt(0)
    setChecked(false)
    setRevealed(false)
    setAudioError(false)
  }

  return (
    <div className="rounded-xl border bg-card p-3 sm:p-6">
      <div className="mx-auto grid max-w-3xl gap-5">
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Button
              size="lg"
              type="button"
              className="h-11"
              onClick={() => void listen()}
            >
              {playing ? (
                <Square aria-hidden="true" />
              ) : (
                <Play aria-hidden="true" />
              )}
              {playing ? m.stop : m.listen}
            </Button>
            <label className="flex max-w-full items-center gap-2 text-sm font-medium">
              {m.tempo}
              <select
                value={tempo}
                onChange={(event) => {
                  stop()
                  setTempo(Number(event.target.value))
                }}
                className="h-11 rounded-lg border bg-background px-2 text-sm tabular-nums focus-visible:ring-2 focus-visible:ring-ring"
              >
                {tempos.map((value) => (
                  <option key={value} value={value}>
                    {numbers.format(value)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="text-sm text-muted-foreground">{m.listenHint}</p>
          {audioError && (
            <p role="alert" className="text-sm text-destructive">
              {m.audioError}
            </p>
          )}
        </div>
        <section aria-labelledby={id} className="grid gap-2">
          <h2 id={id} className="text-base font-semibold">
            {m.answer}
          </h2>
          <RhythmGrid
            rhythm={attempt}
            labels={m}
            numbers={numbers}
            matches={matches}
            onToggle={(position) => {
              setAttempt((previous) => toggleHit(previous, position))
              setChecked(false)
            }}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-11"
              onClick={() => setChecked(true)}
            >
              <Check aria-hidden="true" />
              {m.check}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-11"
              aria-expanded={revealed}
              onClick={() => setRevealed(!revealed)}
            >
              {revealed ? (
                <EyeOff aria-hidden="true" />
              ) : (
                <Eye aria-hidden="true" />
              )}
              {revealed ? m.hide : m.show}
            </Button>
            <Button
              variant="ghost"
              type="button"
              className="h-11 sm:ms-auto"
              onClick={nextRhythm}
            >
              <RefreshCcw aria-hidden="true" />
              {m.newRhythm}
            </Button>
          </div>
          <p
            role="status"
            className="text-sm text-muted-foreground empty:absolute"
          >
            {correct === undefined
              ? ""
              : correct === beats.length
                ? m.allCorrect
                : m.result.replace("{correct}", numbers.format(correct))}
          </p>
        </section>
        {revealed && (
          <section
            aria-labelledby={id + "-solution"}
            className="grid gap-2 border-t pt-4"
          >
            <h2 id={id + "-solution"} className="text-base font-semibold">
              {m.solution}
            </h2>
            <RhythmGrid rhythm={target} labels={m} numbers={numbers} />
          </section>
        )}
      </div>
    </div>
  )
}
