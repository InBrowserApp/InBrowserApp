import { useEffect, useId, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { ScoreDownloadMenu } from "@workspace/ui/components/tool/score-download-menu"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { FileText, Play, Square, Undo2 } from "@workspace/ui/icons"
import {
  exampleScore,
  maxTempo,
  minTempo,
  restoreScore,
  writeAbc,
  type Clef,
  type Note,
  type Score,
} from "./core/score"
import { EditNote, NoteEntry, pickerClass } from "./note-entry"
import { playScore } from "./playback"
import { Staff } from "./staff"
import type English from "./messages/en.json"

const draftKey = "inbrowser.sheet-music-editor.v1"
const buttonClass = "h-auto min-h-10 max-w-full whitespace-normal"

export default function SheetMusicEditor({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const id = useId()
  const [draft, setDraft] = useState<Score[]>([exampleScore])
  const score = draft.at(-1)!
  const [hydrated, setHydrated] = useState(false)
  const [selection, setSelected] = useState<number | null>(null)
  const [active, setActive] = useState<number | null>(null)
  const [tempoText, setTempoText] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const run = useRef<AbortController | null>(null)

  useEffect(() => {
    try {
      const stored = restoreScore(localStorage.getItem(draftKey) ?? "")
      if (stored) setDraft([stored])
    } catch {
      // The editor remains usable when storage is unavailable.
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(draftKey, JSON.stringify(score))
    } catch {
      // A separate copy can still be saved through the download menu.
    }
  }, [hydrated, score])

  useEffect(() => () => run.current?.abort(), [])

  function stop() {
    run.current?.abort()
    run.current = null
    setPlaying(false)
    setActive(null)
  }

  async function play() {
    if (run.current) return
    setAudioError(false)
    const controller = new AbortController()
    try {
      const context = new AudioContext()
      run.current = controller
      controller.signal.addEventListener("abort", () => void context.close(), {
        once: true,
      })
      setPlaying(true)
      await playScore(context, score, controller.signal, setActive, stop)
    } catch {
      if (controller.signal.aborted) return
      stop()
      setAudioError(true)
    }
  }

  function change(next: Score) {
    if (run.current) stop()
    setDraft((history) => [...history.slice(-99), next])
  }

  function commitTempo(input: HTMLInputElement) {
    setTempoText(null)
    if (
      input.validity.valid &&
      input.value &&
      input.valueAsNumber !== score.tempo
    )
      change({ ...score, tempo: input.valueAsNumber })
  }

  function add(note: Note) {
    const index = selection === null ? score.notes.length : selection + 1
    const notes = score.notes.slice()
    notes.splice(index, 0, note)
    change({ ...score, notes })
    setSelected(index)
  }

  function edit(note: Note) {
    const notes = score.notes.slice()
    notes[selection!] = note
    change({ ...score, notes })
  }

  function remove() {
    const notes = score.notes.slice()
    notes.splice(selection!, 1)
    change({ ...score, notes })
    setSelected(null)
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="min-w-0 gap-4 px-3 sm:px-5">
        <div className="flex flex-wrap items-end gap-3">
          <Button
            type="button"
            className={buttonClass}
            disabled={
              !hydrated || !score.notes.some((note) => note.pitch !== null)
            }
            onClick={playing ? stop : () => void play()}
          >
            {playing ? (
              <Square data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Play data-icon="inline-start" aria-hidden="true" />
            )}
            {playing ? m.stop : m.play}
          </Button>
          <label className="grid gap-1.5 text-sm font-medium">
            {m.tempo}
            <Input
              type="number"
              inputMode="numeric"
              dir="ltr"
              min={minTempo}
              max={maxTempo}
              step={1}
              className="h-10 w-24"
              value={tempoText ?? score.tempo}
              onChange={(event) => setTempoText(event.currentTarget.value)}
              onBlur={(event) => commitTempo(event.currentTarget)}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur()
              }}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            {m.clef}
            <select
              value={score.clef}
              className={pickerClass}
              onChange={(event) =>
                change({ ...score, clef: event.currentTarget.value as Clef })
              }
            >
              <option value="treble">{m.treble}</option>
              <option value="bass">{m.bass}</option>
            </select>
          </label>
          <Button
            variant="ghost"
            type="button"
            className={buttonClass}
            disabled={draft.length < 2}
            onClick={() => {
              if (run.current) stop()
              setDraft((history) => history.slice(0, -1))
              setSelected(null)
            }}
          >
            <Undo2 data-icon="inline-start" aria-hidden="true" />
            {m.undo}
          </Button>
          <Button
            variant="ghost"
            type="button"
            className={buttonClass}
            disabled={!score.notes.length}
            onClick={() => {
              change({ ...score, notes: [] })
              setSelected(null)
            }}
          >
            <FileText data-icon="inline-start" aria-hidden="true" />
            {m.newScore}
          </Button>
        </div>
        {audioError && (
          <p role="alert" className="text-sm text-destructive">
            {m.audioError}
          </p>
        )}

        <NoteEntry add={add} messages={m} />

        <section aria-labelledby={id + "-staff"} className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id={id + "-staff"} className="text-base font-semibold">
              {m.score}
            </h2>
            {score.notes.length > 0 && (
              <ScoreDownloadMenu
                messages={m}
                onScore={async (format) => {
                  const { exportAbc } =
                    await import("@workspace/score-export/abc")
                  return exportAbc(
                    writeAbc(score, 3).source,
                    format,
                    "sheet-music",
                    language
                  )
                }}
                source={{
                  label: "ABC",
                  file: () => ({
                    blob: new Blob([writeAbc(score, 3).source], {
                      type: "text/vnd.abc; charset=utf-8",
                    }),
                    filename: "sheet-music.abc",
                  }),
                }}
              />
            )}
          </div>
          <Staff
            score={score}
            selected={selection}
            active={active}
            select={setSelected}
            messages={m}
          />
          <p className="text-sm text-muted-foreground">{m.staffHint}</p>
        </section>

        {score.notes.length > 0 && (
          <div className="border-t pt-3">
            <EditNote
              score={score.notes}
              selected={selection}
              select={setSelected}
              edit={edit}
              remove={remove}
              messages={m}
              language={language}
            />
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
