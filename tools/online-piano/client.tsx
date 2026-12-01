import { useEffect, useId, useMemo, useState } from "react"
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
  Usb,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useMidiInput } from "@workspace/ui/lib/use-midi-input"
import { writeTake, type Sound } from "./core/performance"
import { PianoKeyboard } from "./keyboard"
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
  const piano = usePiano(octave, sound)
  const input = useMidiInput(piano.receiveMidi, piano.resetMidi)
  const midi = useMemo(() => piano.take && writeTake(piano.take), [piano.take])

  useEffect(() => setHydrated(true), [])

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
            {input.supported && !input.enabled && (
              <Button
                type="button"
                variant="outline"
                className="h-auto min-h-10 text-start whitespace-normal"
                disabled={input.enabling}
                onClick={() => {
                  piano.prepareAudio()
                  void input.enable()
                }}
              >
                <Usb aria-hidden="true" data-icon="inline-start" />
                {m.connectMidi}
              </Button>
            )}
            {input.enabled && input.inputs.length > 0 && (
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <Label htmlFor={`${id}-midi`}>{m.midiInput}</Label>
                <select
                  id={`${id}-midi`}
                  className={selectClass}
                  value={input.input?.id ?? ""}
                  onChange={(event) => input.select(event.currentTarget.value)}
                >
                  {input.inputs.map((port) => (
                    <option value={port.id} key={port.id}>
                      {port.name ?? port.id}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {input.enabled && input.inputs.length === 0 && (
              <p className="text-sm text-muted-foreground">{m.noMidiInputs}</p>
            )}
          </div>
          {input.error && (
            <p role="alert" className="text-sm text-destructive">
              {m.midiError}
            </p>
          )}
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
            <h2 className="font-medium">{m.recordingResult}</h2>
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
              <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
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
