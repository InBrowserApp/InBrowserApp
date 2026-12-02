import { useEffect, useId, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Download,
  FileText,
  Minus,
  Play,
  Plus,
  Square,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  emptyBar,
  exampleTab,
  maxTempo,
  minTempo,
  restoreTab,
  setFret,
  tabText,
  type Tab,
  type Tuning,
} from "./core/tab"
import { playTab } from "./playback"
import { Score, type Cell } from "./score"
import type English from "./messages/en.json"

const draftKey = "inbrowser.guitar-tab-editor.v1"
const firstCell: Cell = { bar: 0, step: 0, string: 0 }
const buttonClass = "h-auto min-h-10 max-w-full whitespace-normal"
type History = { tab: Tab; undo: Tab[] }

export default function GuitarTabEditor({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const id = useId()
  const [history, setHistory] = useState<History>(() => ({
    tab: exampleTab(),
    undo: [],
  }))
  const { tab, undo } = history
  const [hydrated, setHydrated] = useState(false)
  const [cursor, setCursor] = useState(firstCell)
  const [tempoText, setTempoText] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [error, setError] = useState(false)
  const run = useRef<AbortController | null>(null)

  useEffect(() => {
    try {
      const draft = restoreTab(localStorage.getItem(draftKey) ?? "")
      if (draft) setHistory({ tab: draft, undo: [] })
    } catch {
      // Browser storage can be unavailable while the editor is still usable.
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(draftKey, JSON.stringify(tab))
    } catch {
      // Keep the current work accessible through text export.
    }
  }, [tab, hydrated])

  useEffect(() => () => run.current?.abort(), [])

  function stop() {
    run.current?.abort()
    run.current = null
    setPlaying(false)
    setActiveStep(null)
  }

  async function play() {
    if (run.current) return
    setError(false)
    const controller = new AbortController()
    try {
      const context = new AudioContext()
      run.current = controller
      controller.signal.addEventListener("abort", () => void context.close(), {
        once: true,
      })
      setPlaying(true)
      await playTab(context, tab, controller.signal, setActiveStep, stop)
    } catch {
      if (controller.signal.aborted) return
      stop()
      setError(true)
    }
  }

  function change(update: (current: Tab) => Tab) {
    if (run.current) stop()
    setHistory((history) => {
      const next = update(history.tab)
      return history.tab === next
        ? history
        : { tab: next, undo: [...history.undo.slice(-99), history.tab] }
    })
  }

  function undoEdit() {
    if (undo.length === 0) return
    if (run.current) stop()
    setHistory(({ tab, undo }) => ({
      tab: undo.at(-1) ?? tab,
      undo: undo.slice(0, -1),
    }))
  }

  function commitTempo(input: HTMLInputElement) {
    setTempoText(null)
    if (
      input.validity.valid &&
      input.value &&
      input.valueAsNumber !== tab.tempo
    ) {
      const tempo = input.valueAsNumber
      change((current) => ({ ...current, tempo }))
    }
  }

  function addBar() {
    change((current) => ({ ...current, bars: [...current.bars, emptyBar()] }))
  }

  function newTab() {
    setCursor(firstCell)
    change((current) => ({ ...current, bars: [emptyBar()] }))
  }

  const text = tabText(tab)
  const hasNotes = tab.bars.some((bar) =>
    bar.some((step) => step.some((fret) => fret !== null))
  )

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="min-w-0 gap-4 px-3 sm:px-5">
        <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
          <Button
            type="button"
            className={buttonClass}
            disabled={!hydrated || !hasNotes}
            onClick={playing ? stop : () => void play()}
          >
            {playing ? (
              <Square aria-hidden="true" data-icon="inline-start" />
            ) : (
              <Play aria-hidden="true" data-icon="inline-start" />
            )}
            {playing ? m.stop : m.play}
          </Button>
          <div className="grid gap-1.5">
            <Label htmlFor={id + "-tempo"}>{m.tempo}</Label>
            <Input
              id={id + "-tempo"}
              type="number"
              step={1}
              min={minTempo}
              max={maxTempo}
              inputMode="numeric"
              dir="ltr"
              className="h-10 w-24"
              value={tempoText ?? tab.tempo}
              onChange={(event) => setTempoText(event.currentTarget.value)}
              onBlur={(event) => commitTempo(event.currentTarget)}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur()
              }}
            />
          </div>
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={id + "-tuning"}>{m.tuning}</Label>
            <select
              id={id + "-tuning"}
              className="h-10 min-w-0 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring"
              value={tab.tuning}
              onChange={(event) => {
                const tuning = event.currentTarget.value as Tuning
                change((current) => ({ ...current, tuning }))
              }}
            >
              <option value="standard">{m.standard}</option>
              <option value="dropD">{m.dropD}</option>
            </select>
          </div>
          <Button
            variant="ghost"
            type="button"
            className={buttonClass}
            disabled={!undo.length}
            onClick={undoEdit}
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

        <div className="grid min-w-0 gap-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-sm text-muted-foreground">{m.editHint}</p>
            <p className="text-xs font-medium text-muted-foreground">
              {m.rhythm}
            </p>
          </div>
          <Score
            tab={tab}
            cursor={{
              ...cursor,
              bar: Math.min(cursor.bar, tab.bars.length - 1),
            }}
            select={setCursor}
            edit={(cell, fret) => {
              if (tab.bars[cell.bar]![cell.step]![cell.string] !== fret) {
                change((current) =>
                  setFret(current, cell.bar, cell.step, cell.string, fret)
                )
              }
            }}
            undo={undoEdit}
            activeStep={activeStep}
            messages={m}
            language={language}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              type="button"
              className={buttonClass}
              onClick={addBar}
            >
              <Plus aria-hidden="true" data-icon="inline-start" />
              {m.addBar}
            </Button>
            <Button
              variant="ghost"
              type="button"
              className={buttonClass}
              disabled={tab.bars.length === 1}
              onClick={() =>
                change((current) => ({
                  ...current,
                  bars: current.bars.slice(0, -1),
                }))
              }
            >
              <Minus aria-hidden="true" data-icon="inline-start" />
              {m.removeBar}
            </Button>
            <Button
              variant="ghost"
              type="button"
              className={buttonClass}
              onClick={newTab}
            >
              <FileText aria-hidden="true" data-icon="inline-start" />
              {m.newTab}
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t pt-3">
          <ToolCopyButton
            size="default"
            className={buttonClass}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyError}
          />
          <Button
            type="button"
            variant="outline"
            className={buttonClass}
            onClick={() =>
              downloadBlob(
                new Blob([text], { type: "text/plain;charset=utf-8" }),
                "guitar-tab.txt"
              )
            }
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.download}
          </Button>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
