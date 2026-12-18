import { useState, useEffect, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Check,
  Play,
  RotateCcw,
  SkipForward,
  Square,
  Volume2,
  X,
} from "@workspace/ui/icons"
import {
  basic,
  draw,
  intervals,
  modes,
  playPair,
  steps,
  type Interval,
  type Mode,
  type Pair,
} from "./core/ears"
import type english from "./messages/en.json"
export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const action = "min-h-11 h-auto max-w-full whitespace-normal"
function close(ref: { current: AudioContext | null }) {
  const audio = ref.current
  ref.current = null
  void audio?.close()
}
export default function IntervalEarTraining({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [mode, setMode] = useState<Mode>("up")
  const [all, setAll] = useState(false)
  const [pair, setPair] = useState<Pair>()
  const [answer, setAnswer] = useState<Interval>()
  const [score, setScore] = useState({ hits: 0, total: 0 })
  const [state, setState] = useState<"loading" | "idle" | "playing" | "error">(
    "loading"
  )
  const playing = state === "playing"
  const primary = useRef<HTMLButtonElement>(null)
  const audio = useRef<AudioContext | null>(null)
  const options = all ? intervals : basic
  const number = new Intl.NumberFormat(lang).format
  useEffect(() => {
    setState("idle")
    return () => close(audio)
  }, [])
  function stop() {
    close(audio)
    setState("idle")
  }
  function reset() {
    stop()
    setAnswer(undefined)
    setPair(undefined)
    setScore({ hits: 0, total: 0 })
  }
  async function play(question: Pair, choice?: Interval) {
    primary.current?.focus()
    let timer: number | undefined
    let run: AudioContext | undefined
    try {
      run = new AudioContext()
      audio.current = run
      setState("playing")
      await Promise.race([
        run.resume(),
        new Promise((_, reject) => {
          timer = window.setTimeout(reject, 5000)
        }),
      ])
      if (audio.current !== run) return
      playPair(
        run,
        { ...question, interval: choice ?? question.interval },
        mode,
        () => {
          if (audio.current !== run) return
          stop()
          setPair(question)
        }
      )
    } catch {
      if (run && audio.current !== run) return
      close(audio)
      setState("error")
    } finally {
      window.clearTimeout(timer)
    }
  }
  function next() {
    setAnswer(undefined)
    setPair(undefined)
    void play(draw(options, pair))
  }
  function guess(k: Interval) {
    primary.current?.focus()
    setAnswer(k)
    setScore({
      hits: score.hits + Number(k === pair?.interval),
      total: score.total + 1,
    })
  }
  const correct = answer && answer === pair?.interval
  const main = playing
    ? { icon: Square, label: m.stop, click: stop }
    : answer
      ? { icon: SkipForward, label: m.next, click: next }
      : pair
        ? { icon: Play, label: m.again, click: () => void play(pair) }
        : { icon: Play, label: m.play, click: next }
  return (
    <fieldset
      disabled={state === "loading"}
      className="min-w-0 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-6"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5">
        <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.mode}
            <select
              className={selectClass}
              value={mode}
              onChange={(e) => {
                reset()
                setMode(e.target.value as Mode)
              }}
            >
              {modes.map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.set}
            <select
              className={selectClass}
              value={all ? "all" : "basic"}
              onChange={(e) => {
                reset()
                setAll(e.target.value === "all")
              }}
            >
              <option value="basic">{m.basic}</option>
              <option value="all">{m.all}</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-y py-2">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {m.score}
            <bdi dir="ltr" className="font-semibold tabular-nums">
              {number(score.hits)} / {number(score.total)}
            </bdi>
          </div>
          <Button variant="ghost" className={action} onClick={reset}>
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button ref={primary} className={action} onClick={main.click}>
            <main.icon />
            {main.label}
          </Button>
          {answer && pair && (
            <>
              <Button
                variant="outline"
                disabled={playing}
                className={action}
                onClick={() => void play(pair)}
              >
                <Volume2 />
                {m.again}
              </Button>
              {!correct && (
                <Button
                  variant="outline"
                  disabled={playing}
                  className={action}
                  onClick={() => void play(pair, answer)}
                >
                  <Volume2 />
                  {m.compare}
                </Button>
              )}
            </>
          )}
        </div>
        {state === "error" && (
          <p className="text-center text-sm text-destructive" role="alert">
            {m.error}
          </p>
        )}
        <div role="status" className="grid gap-1 text-center">
          {answer && pair ? (
            <>
              <p className="font-medium">
                {correct ? m.correct : m.solution} · {m[pair.interval]}
              </p>
              <p className="text-sm text-muted-foreground">
                {m.steps} · {number(steps(pair.interval))}
                {!correct && " · " + m.choice + " · " + m[answer]}
              </p>
            </>
          ) : (
            <p className="min-h-6 font-medium">{pair && m.question}</p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {options.map((k) => {
            const right = answer && k === pair?.interval
            const wrong = answer === k && !correct
            return (
              <Button
                key={k}
                variant={right ? "default" : "outline"}
                className={
                  "h-auto min-h-14 min-w-0 px-2 whitespace-normal " +
                  (answer ? "disabled:opacity-100 " : "") +
                  (wrong ? "border-destructive text-destructive" : "")
                }
                disabled={!pair || playing || !!answer}
                onClick={() => guess(k)}
              >
                {right ? <Check /> : wrong ? <X /> : null}
                {m[k]}
              </Button>
            )
          })}
        </div>
      </div>
    </fieldset>
  )
}
