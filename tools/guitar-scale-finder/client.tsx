import { useEffect, useRef, useState, type CSSProperties } from "react"
import {
  playNote,
  neighbor,
  patterns,
  positions,
  scaleNotes,
  tonics,
  tuning,
  type Scale,
} from "./core/fret"
import type english from "./messages/en.json"
import "./fret.css"

export type Messages = typeof english
const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}
function place(string: number, fret: number) {
  return { "--string": string, "--fret": fret } as CSSProperties
}

export default function GuitarScaleFinder({
  messages: m,
}: {
  messages: Messages
}) {
  const [scale, setScale] = useState<Scale>("minorPentatonic")
  const [root, setRoot] = useState(9)
  const [degrees, setDegrees] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(false)
  const [playing, setPlaying] = useState<{
    tone: OscillatorNode
    index: number
  }>()
  const [cursor, setCursor] = useState(0)
  const audio = useRef<AudioContext | null>(null)
  const request = useRef(0)
  const notes = scaleNotes(root, scale)
  const cells = positions(notes)
  const active = cells[cursor]?.note ? cells[cursor] : cells.find((c) => c.note)
  const board = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setReady(true)
    return () => {
      request.current = 0
      void audio.current?.close()
      audio.current = null
    }
  }, [])
  async function play(midi: number, index: number) {
    let timeout: number | undefined
    const id = ++request.current
    try {
      const context = (audio.current ??= new AudioContext())
      await Promise.race([
        context.resume(),
        new Promise((_, reject) => {
          timeout = window.setTimeout(reject, 5000)
        }),
      ])
      if (id !== request.current) return
      const tone = playNote(context, midi)
      tone.onended = () =>
        setPlaying((value) => (value?.tone === tone ? undefined : value))
      setPlaying({ tone, index })
      setError(false)
    } catch {
      if (id !== request.current) return
      void audio.current?.close()
      audio.current = null
      setError(true)
    } finally {
      window.clearTimeout(timeout)
    }
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="fret-options grid grid-cols-1 gap-3 min-[360px]:grid-cols-[1fr_2fr] sm:grid-cols-[2fr_1fr_2fr]">
        <label className="col-span-full sm:col-auto">
          {m.scale}
          <select
            value={scale}
            onChange={(e) => setScale(e.target.value as Scale)}
          >
            {(Object.keys(patterns) as Scale[]).map((id) => (
              <option key={id} value={id}>
                {m[id]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {m.root}
          <select
            dir="ltr"
            value={root}
            onChange={(e) => setRoot(Number(e.target.value))}
          >
            {tonics(scale).map((name, i) => (
              <option key={i} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {m.labels}
          <select
            value={degrees ? "degrees" : "notes"}
            onChange={(e) => setDegrees(e.target.value === "degrees")}
          >
            <option value="notes">{m.notes}</option>
            <option value="degrees">{m.degrees}</option>
          </select>
        </label>
      </div>
      <div
        dir="ltr"
        className="flex flex-wrap justify-center gap-1 tabular-nums"
      >
        {notes.map((n) => (
          <span
            key={n.degree}
            className="grid min-w-8 justify-items-center rounded-md bg-muted px-1 py-1 text-sm sm:min-w-14"
          >
            <strong>{n.name}</strong>
            <span className="text-muted-foreground">{n.degree}</span>
          </span>
        ))}
      </div>
      <p className="text-center text-sm text-muted-foreground">{m.hint}</p>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m.error}
        </p>
      )}
      <div className="fret-wrap">
        <div
          ref={board}
          role="group"
          aria-label={m.board}
          className="fret-board"
          dir="ltr"
        >
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="fret-number" style={place(0, i)}>
              {i}
            </span>
          ))}
          {tuning.map(({ pitch, name }, i) => (
            <strong key={pitch} style={place(i + 1, -1)}>
              {name}
            </strong>
          ))}
          {cells.map((cell, index) => {
            const { string, fret, midi, note } = cell
            return (
              <div
                className="fret-cell"
                key={index}
                data-open={fret === 0}
                style={place(string, fret)}
              >
                {note && (
                  <button
                    type="button"
                    data-root={note.degree === "1"}
                    data-playing={index === playing?.index}
                    tabIndex={active === cell ? 0 : -1}
                    data-position={index}
                    aria-label={m.position
                      .replace("{string}", String(string))
                      .replace("{fret}", String(fret))
                      .replace("{note}", note.name)
                      .replace("{degree}", note.degree)}
                    onClick={() => void play(midi, index)}
                    onFocus={() => setCursor(index)}
                    onKeyDown={(e) => {
                      const delta = arrows[e.key]
                      if (!delta) return
                      e.preventDefault()
                      const [x, y] = delta
                      const vertical =
                        getComputedStyle(board.current!)
                          .getPropertyValue("--vertical")
                          .trim() === "1"
                      const next = neighbor(
                        cells,
                        cell,
                        vertical ? y : x,
                        vertical ? -x : y
                      )
                      if (next)
                        board
                          .current!.querySelector<HTMLButtonElement>(
                            '[data-position="' + cells.indexOf(next) + '"]'
                          )
                          ?.focus()
                    }}
                  >
                    {degrees ? note.degree : note.name}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </fieldset>
  )
}
