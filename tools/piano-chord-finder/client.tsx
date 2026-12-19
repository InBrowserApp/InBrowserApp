import { useState, useEffect, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Play, Square } from "@workspace/ui/icons"
import {
  roots,
  types,
  chord,
  playNotes,
  white,
  type Quality,
  type Mode,
} from "./core/pch"
import type english from "./messages/en.json"
export type Messages = typeof english
const naturals = [...white, ...white.map((n) => n + 12)]
const keys = Array.from({ length: 24 }, (_, n) => {
  const black = !naturals.includes(n)
  const index = naturals.indexOf(black ? n + 1 : n)
  return { midi: n + 60, black, x: index * 50 + (black ? 0 : 25) }
}).sort((a, b) => Number(a.black) - Number(b.black))
function Keyboard({
  notes,
  label,
}: {
  notes: { midi: number }[]
  label: string
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      className="w-full rounded-md border border-zinc-500 bg-zinc-900"
      viewBox="0 0 700 206"
      direction="ltr"
    >
      {keys.map(({ midi, black, x }) => {
        const w = black ? 33 : 48
        const h = black ? 125 : 204
        const index = notes.findIndex((n) => n.midi === midi)
        const active = index !== -1
        return (
          <g key={midi}>
            <rect
              x={x - w / 2}
              y={0}
              width={w}
              height={h}
              rx={3}
              fill={
                active
                  ? black
                    ? "#1d4ed8"
                    : "#bfdbfe"
                  : black
                    ? "#18181b"
                    : "#fafafa"
              }
            />
            {active && (
              <g>
                <circle
                  cx={x}
                  cy={h - 25}
                  r="15"
                  fill={black ? "white" : "#1e40af"}
                />
                <text
                  x={x}
                  y={h - 16}
                  textAnchor="middle"
                  fontSize="26"
                  fontWeight="bold"
                  fill={black ? "#1e40af" : "white"}
                >
                  {index + 1}
                </text>
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}
function close(ref: { current: AudioContext | null }) {
  const context = ref.current
  ref.current = null
  void context?.close()
}
function Playback({ notes, m }: { notes: { midi: number }[]; m: Messages }) {
  const audio = useRef<AudioContext | null>(null)
  const [state, setState] = useState<Mode | "idle" | "error">("idle")
  useEffect(() => () => close(audio), [])
  function stop() {
    close(audio)
    setState("idle")
  }
  async function play(mode: Mode) {
    close(audio)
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
      playNotes(run, notes, mode, () => {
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
    <div className="flex flex-wrap justify-center gap-2">
      {(["chord", "arpeggio"] as const).map((mode) => (
        <Button
          key={mode}
          variant={mode === "chord" ? "default" : "outline"}
          className="grid h-auto min-h-11 max-w-full whitespace-normal"
          onClick={() => (state === mode ? stop() : void play(mode))}
        >
          <span
            className="col-start-1 row-start-1 flex items-center justify-center gap-2"
            style={{ visibility: state === mode ? "hidden" : "visible" }}
          >
            <Play />
            {m[mode]}
          </span>
          <span
            className="col-start-1 row-start-1 flex items-center justify-center gap-2"
            style={{ visibility: state === mode ? "visible" : "hidden" }}
          >
            <Square />
            {m.stop}
          </span>
        </Button>
      ))}
      {state === "error" && (
        <p role="alert" className="w-full text-center text-sm text-destructive">
          {m.error}
        </p>
      )}
    </div>
  )
}
const select =
  "h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base"
export default function PianoChordFinder({
  messages: m,
}: {
  messages: Messages
}) {
  const [root, setRoot] = useState("C")
  const [quality, setQuality] = useState<Quality>("major")
  const [inversion, setInversion] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { symbol, notes } = chord(root, quality, inversion)
  return (
    <fieldset
      disabled={!ready}
      className="mx-auto grid w-full max-w-4xl min-w-0 gap-5 rounded-xl border bg-card p-3 [overflow-wrap:anywhere] sm:p-6"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_2fr_2fr]">
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.root}
          <select
            dir="ltr"
            className={select}
            value={root}
            onChange={(e) => setRoot(e.target.value)}
          >
            {roots.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.quality}
          <select
            className={select}
            value={quality}
            onChange={(e) => {
              setQuality(e.target.value as Quality)
              setInversion(0)
            }}
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {m[t]}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {m.inversion}
          <select
            className={select}
            value={inversion}
            onChange={(e) => setInversion(Number(e.target.value))}
          >
            {m.positions.slice(0, notes.length).map((s, i) => (
              <option key={s} value={i}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        role="status"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <h2 dir="ltr" className="text-3xl font-semibold">
          {symbol}
        </h2>
        <div className="grid gap-1">
          <p className="text-sm text-muted-foreground">{m.notes}</p>
          <ol dir="ltr" className="flex flex-wrap gap-3">
            {notes.map(({ name }, i) => (
              <li
                key={name}
                className="flex items-center gap-1.5 text-lg font-medium"
              >
                <span className="grid size-5 place-items-center rounded-full bg-blue-800 text-xs text-white">
                  {i + 1}
                </span>
                {name}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Keyboard notes={notes} label={m.keyboard} />
      <Playback notes={notes} m={m} key={symbol} />
    </fieldset>
  )
}
