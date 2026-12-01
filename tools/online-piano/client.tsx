import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Switch } from "@workspace/ui/components/ui/switch"
import {
  ChevronDown,
  Circle,
  Download,
  FileMusic,
  Minus,
  Play,
  Plus,
  Square,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { writeTake, type Sound } from "./core/performance"
import { PianoKeyboard } from "./keyboard"
import { MidiControls } from "./midi-controls"
import { ScoreResult, selectClass } from "./score-result"
import { usePiano } from "./use-piano"

import type English from "./messages/en.json"

export default function OnlinePiano({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const id = useId()
  const [hydrated, setHydrated] = useState(false)
  const [octave, setOctave] = useState(4)
  const [sound, setSound] = useState<Sound>("grand")
  const [bpm, setBpm] = useState("120")
  const [metronome, setMetronome] = useState(false)
  const [scoreOpen, setScoreOpen] = useState(false)
  const resultTitle = useRef<HTMLHeadingElement>(null)
  const scoreSummary = useRef<HTMLElement>(null)
  const piano = usePiano(octave, sound)
  const midi = useMemo(() => piano.take && writeTake(piano.take), [piano.take])

  useEffect(() => setHydrated(true), [])
  useEffect(() => {
    if (!piano.take) return
    resultTitle.current?.focus({ preventScroll: true })
    scoreSummary.current?.scrollIntoView({ block: "nearest" })
  }, [piano.take])

  function start() {
    const tempo = Math.max(30, Math.min(240, Math.round(Number(bpm) || 120)))
    setBpm(String(tempo))
    piano.startRecording(tempo, metronome)
  }

  return (
    <div className="space-y-4">
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-3">
          <fieldset
            disabled={!hydrated}
            className="flex min-w-0 flex-wrap items-end justify-between gap-3"
          >
            <div className="min-w-0 space-y-1.5">
              <Label htmlFor={`${id}-sound`}>{m.sound}</Label>
              <select
                id={`${id}-sound`}
                className={selectClass}
                value={sound}
                disabled={piano.recording}
                onChange={(event) =>
                  setSound(
                    event.currentTarget.value === "electric"
                      ? "electric"
                      : "grand"
                  )
                }
              >
                <option value="grand">{m.grand}</option>
                <option value="electric">{m.electric}</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-10"
                aria-label={m.previousOctave}
                title={m.previousOctave}
                disabled={octave === 1}
                onClick={() => setOctave(octave - 1)}
              >
                <Minus aria-hidden="true" />
              </Button>
              <bdi className="px-1 text-sm tabular-nums" aria-live="polite">
                C{octave}–C{octave + 1}
              </bdi>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-10"
                aria-label={m.nextOctave}
                title={m.nextOctave}
                disabled={octave === 7}
                onClick={() => setOctave(octave + 1)}
              >
                <Plus aria-hidden="true" />
              </Button>
            </div>
          </fieldset>
          <PianoKeyboard
            octave={octave}
            active={piano.active}
            label={m.keys}
            enabled={hydrated}
            press={piano.press}
            release={piano.release}
            activate={piano.prepareAudio}
          />
          <p className="text-sm text-muted-foreground">{m.keyboardHint}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant={piano.sustain ? "default" : "outline"}
              className="h-auto min-h-10 whitespace-normal"
              disabled={!hydrated}
              aria-pressed={piano.sustain}
              onClick={piano.toggleSustain}
            >
              {m.sustain}
            </Button>
            <MidiControls
              messages={m}
              activate={piano.prepareAudio}
              receive={piano.receiveMidi}
              reset={piano.resetMidi}
            />
          </div>
          {piano.audioStatus && (
            <p
              role={piano.audioStatus === "soundError" ? "alert" : "status"}
              className="text-sm text-muted-foreground"
            >
              {m[piano.audioStatus]}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>

      <ToolPanelCard>
        <ToolPanelCardContent className="flex-row flex-wrap items-end gap-3">
          <fieldset
            disabled={!hydrated || piano.recording}
            className="flex min-w-0 flex-wrap items-end gap-x-4 gap-y-3"
          >
            <div className="space-y-1.5">
              <Label htmlFor={`${id}-bpm`}>{m.tempo}</Label>
              <Input
                id={`${id}-bpm`}
                dir="ltr"
                className="h-10 w-24"
                min={30}
                max={240}
                step={1}
                type="number"
                inputMode="numeric"
                value={bpm}
                onChange={(event) => setBpm(event.currentTarget.value)}
              />
            </div>
            <div className="flex min-h-10 items-center gap-2">
              <Switch
                id={`${id}-click`}
                checked={metronome}
                onCheckedChange={setMetronome}
              />
              <Label htmlFor={`${id}-click`}>{m.metronome}</Label>
            </div>
          </fieldset>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant={piano.recording ? "outline" : "default"}
              disabled={!hydrated}
              className="h-auto min-h-11 whitespace-normal"
              onClick={piano.recording ? piano.stopRecording : start}
            >
              {piano.recording ? (
                <Square aria-hidden="true" data-icon="inline-start" />
              ) : (
                <Circle
                  aria-hidden="true"
                  data-icon="inline-start"
                  className="fill-current"
                />
              )}
              {piano.recording ? m.stopRecording : m.record}
            </Button>
            {piano.recording && (
              <p role="status" className="text-sm font-medium text-destructive">
                {m.recording}
              </p>
            )}
            {piano.emptyTake && (
              <p role="status" className="text-sm text-muted-foreground">
                {m.emptyTake}
              </p>
            )}
          </div>
        </ToolPanelCardContent>
      </ToolPanelCard>

      {midi && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <h2 ref={resultTitle} tabIndex={-1} className="font-medium">
              {m.recordingResult}
            </h2>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-auto min-h-11 whitespace-normal"
                disabled={piano.recording}
                onClick={
                  piano.playing
                    ? piano.stopPlayback
                    : () => void piano.playTake()
                }
              >
                {piano.playing ? (
                  <Square aria-hidden="true" data-icon="inline-start" />
                ) : (
                  <Play aria-hidden="true" data-icon="inline-start" />
                )}
                {piano.playing ? m.stopPlayback : m.play}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto min-h-11 whitespace-normal"
                onClick={() =>
                  downloadBlob(
                    new Blob([midi], { type: "audio/midi" }),
                    "piano-recording.mid"
                  )
                }
              >
                <Download aria-hidden="true" data-icon="inline-start" />
                {m.downloadMidi}
              </Button>
            </div>
            <details
              className="group overflow-hidden rounded-lg border"
              onToggle={(event) => setScoreOpen(event.currentTarget.open)}
            >
              <summary
                ref={scoreSummary}
                className="flex min-h-11 cursor-pointer scroll-mb-4 items-center gap-2 px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring [&::-webkit-details-marker]:hidden"
              >
                <FileMusic aria-hidden="true" className="size-4 shrink-0" />
                {m.showScore}
                <ChevronDown
                  aria-hidden="true"
                  className="ms-auto size-4 shrink-0 group-open:rotate-180"
                />
              </summary>
              {scoreOpen && (
                <ScoreResult midi={midi} language={language} messages={m} />
              )}
            </details>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
