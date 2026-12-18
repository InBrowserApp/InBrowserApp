import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Play, Square } from "@workspace/ui/icons"
import { keys, circle, playScale, modes, type Mode } from "./core/fifths"
import type english from "./messages/en.json"
import "./circle.css"
export type Messages = typeof english

function close(ref: { current: AudioContext | null }) {
  const context = ref.current
  ref.current = null
  void context?.close()
}
export default function CircleOfFifths({
  messages: m,
}: {
  messages: Messages
}) {
  const [selected, select] = useState(0)
  const [state, setState] = useState<Mode | "idle" | "loading" | "error">(
    "loading"
  )
  const audio = useRef<AudioContext | null>(null)
  const key = keys[selected + 7]!
  useEffect(() => {
    setState("idle")
    return () => close(audio)
  }, [])
  function stop() {
    close(audio)
    setState("idle")
  }
  function choose(n: number) {
    stop()
    select(n)
  }
  async function play(mode: Mode) {
    stop()
    if (state === mode) return
    let run: AudioContext | undefined
    let timer: number | undefined
    try {
      run = new AudioContext()
      audio.current = run
      setState(mode)
      await Promise.race([
        run.resume(),
        new Promise((_, reject) => {
          timer = window.setTimeout(reject, 5000)
        }),
      ])
      if (audio.current !== run) return
      playScale(run, selected, mode, () => {
        if (audio.current === run) stop()
      })
    } catch {
      if (run && audio.current !== run) return
      close(audio)
      setState("error")
    } finally {
      window.clearTimeout(timer)
    }
  }
  return (
    <fieldset
      disabled={state === "loading"}
      className="grid min-w-0 grid-cols-1 items-center gap-5 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 justify-items-center gap-4">
        <div
          className="fifths-wheel"
          role="group"
          aria-label={m.wheel}
          dir="ltr"
        >
          {circle(selected).map((pair, i) => {
            const angle = i * 30
            return (
              <button
                type="button"
                key={i}
                aria-label={pair.pair}
                aria-pressed={selected === pair.fifths}
                onClick={() => choose(pair.fifths)}
                className="fifths-sector"
                style={{ transform: "rotate(" + angle + "deg)" }}
              >
                <span style={{ transform: "rotate(" + -angle + "deg)" }}>
                  {pair.major.notes[0]}
                </span>
                <span style={{ transform: "rotate(" + -angle + "deg)" }}>
                  {pair.minor.chords[0]}
                </span>
              </button>
            )
          })}
          <div className="fifths-center" aria-hidden="true">
            <strong className="text-[7cqw]">{key.symbol}</strong>
            <span className="max-w-[29cqw] text-center text-[4cqw] leading-tight">
              {key.accidentals.join(" ")}
            </span>
          </div>
        </div>
        <p className="max-w-md text-center text-sm text-muted-foreground">
          {m.hint}
        </p>
      </div>
      <div className="grid min-w-0 gap-4">
        <label className="grid gap-2 text-sm font-medium">
          {m.signature}
          <select
            dir="ltr"
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
            value={selected}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {keys.map((k) => (
              <option key={k.fifths} value={k.fifths}>
                {k.pair} · {k.symbol}
              </option>
            ))}
          </select>
        </label>
        <p role="status" className="sr-only">
          {key.pair} · {key.accidentals.join(" ") || m.none}
        </p>
        {modes.map((mode) => {
          const scale = key[mode]
          const active = state === mode
          const action = active ? m.stop : m.play
          return (
            <section
              key={mode}
              className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 max-[360px]:px-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">
                  <bdi dir="ltr">{scale.notes[0]}</bdi> · {m[mode]}
                </h2>
                <Button
                  variant={active ? "default" : "outline"}
                  className="h-auto min-h-11 max-w-full whitespace-normal"
                  aria-label={action + " · " + m[mode]}
                  onClick={() => void play(mode)}
                >
                  {active ? <Square /> : <Play />}
                  {action}
                </Button>
              </div>
              <dl className="grid gap-3">
                {(["notes", "chords"] as const).map((row) => (
                  <div key={row} className="grid gap-1.5">
                    <dt className="text-sm text-muted-foreground">{m[row]}</dt>
                    <dd
                      dir="ltr"
                      className="grid grid-cols-7 text-center text-sm font-medium max-[360px]:text-[13px] sm:text-base"
                    >
                      {scale[row].map((note, i) => (
                        <span
                          key={note}
                          className={
                            i === 0
                              ? "rounded-md bg-muted py-1 font-bold"
                              : "py-1"
                          }
                        >
                          {note}{" "}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )
        })}
        {state === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {m.error}
          </p>
        )}
      </div>
    </fieldset>
  )
}
