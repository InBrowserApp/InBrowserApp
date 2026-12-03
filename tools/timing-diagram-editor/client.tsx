import { ExpandableWorkspace } from "@workspace/ui/components/tool/expandable-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, Lightbulb, Plus, Trash2, Undo2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useId, useRef, useState } from "react"

import { exportSvg, TimingDiagram } from "./components/timing-diagram"
import { parseWaveform, waveJson } from "./core/waveform"
import type english from "./messages/en.json"

type Messages = typeof english
type Track = { id: number; name: string; waveform: string }
type Workspace = { tracks: Track[]; previous: Track[] | null }

const example: Track[] = [
  { id: 1, name: "CLK", waveform: "0101010101" },
  { id: 2, name: "DATA", waveform: "x.0.1...z." },
  { id: 3, name: "VALID", waveform: "0.1...0..." },
  { id: 4, name: "READY", waveform: "0...1...0." },
]

export default function Client({ messages }: { messages: Messages }) {
  const [{ tracks, previous }, setWorkspace] = useState<Workspace>({
    tracks: example,
    previous: null,
  })
  const nextId = useRef(example.length + 1)
  const svg = useRef<SVGSVGElement>(null)
  const id = useId()
  const rows = tracks.map((track, index) => ({
    ...track,
    label:
      track.name.trim() ||
      messages.defaultName.replace("{number}", String(index + 1)),
    parsed: parseWaveform(track.waveform),
  }))
  const signals = rows.flatMap(({ label, parsed }) =>
    parsed.kind === "valid"
      ? [{ name: label, wave: parsed.wave, states: parsed.states }]
      : []
  )

  function update(next: Track[]) {
    setWorkspace((current) =>
      current.tracks === next
        ? current
        : { tracks: next, previous: current.tracks }
    )
  }

  function add() {
    const newTrack = { id: nextId.current++, name: "", waveform: "" }
    update([...tracks, newTrack])
    window.requestAnimationFrame(() => {
      document.getElementById(`${id}-name-${newTrack.id}`)?.focus()
    })
  }

  function edit(
    trackId: number,
    changes: Partial<Pick<Track, "name" | "waveform">>
  ) {
    update(
      tracks.map((track) =>
        track.id === trackId ? { ...track, ...changes } : track
      )
    )
  }

  function undo() {
    if (previous) setWorkspace({ tracks: previous, previous: null })
  }

  return (
    <ExpandableWorkspace label={messages.diagram} messages={messages}>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <section className="min-w-0 rounded-xl border bg-card p-3 shadow-sm sm:p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold">{messages.signals}</h2>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => update(example)}
              >
                <Lightbulb aria-hidden="true" />
                {messages.example}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={undo}
                disabled={!previous}
              >
                <Undo2 aria-hidden="true" />
                {messages.undo}
              </Button>
            </div>
          </div>
          <p
            id={`${id}-hint`}
            className="mb-3 text-sm leading-snug text-muted-foreground"
          >
            {messages.hint}
          </p>
          {!!tracks.length && (
            <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_2rem] gap-2 text-sm">
              <span className="font-medium">{messages.name}</span>
              <span className="font-medium">{messages.waveform}</span>
              <span />
              {rows.map(
                ({ id: trackId, name, waveform, label, parsed }, index) => {
                  const invalid = parsed.kind === "invalid"
                  const messageId = `${id}-wave-${trackId}`
                  return (
                    <div className="contents" key={trackId}>
                      <Input
                        id={`${id}-name-${trackId}`}
                        aria-label={messages.nameLabel.replace(
                          "{number}",
                          String(index + 1)
                        )}
                        className="min-w-0"
                        value={name}
                        placeholder={label}
                        onChange={(event) =>
                          edit(trackId, { name: event.target.value })
                        }
                        dir="auto"
                      />
                      <div className="min-w-0">
                        <Input
                          aria-label={messages.waveLabel.replace(
                            "{name}",
                            label
                          )}
                          aria-invalid={invalid || undefined}
                          aria-describedby={invalid ? messageId : `${id}-hint`}
                          className="min-w-0 font-mono"
                          value={waveform}
                          onChange={(event) =>
                            edit(trackId, { waveform: event.target.value })
                          }
                          spellCheck={false}
                          autoCorrect="off"
                          autoCapitalize="off"
                          dir="ltr"
                        />
                        {invalid && (
                          <p
                            id={messageId}
                            className="mt-1 text-xs text-destructive"
                          >
                            {messages.invalid}
                          </p>
                        )}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={messages.remove.replace("{name}", label)}
                        title={messages.remove.replace("{name}", label)}
                        onClick={() =>
                          update(tracks.filter(({ id }) => id !== trackId))
                        }
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  )
                }
              )}
            </div>
          )}
          <Button type="button" className="mt-3" onClick={add}>
            <Plus aria-hidden="true" />
            {messages.add}
          </Button>
        </section>

        <section className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-3 sm:px-4">
            <h2 id={`${id}-diagram`} className="text-base font-semibold">
              {messages.diagram}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={!signals.length}
                onClick={() => {
                  if (svg.current)
                    downloadBlob(
                      new Blob([exportSvg(svg.current)], {
                        type: "image/svg+xml",
                      }),
                      "timing-diagram.svg"
                    )
                }}
              >
                <Download aria-hidden="true" />
                {messages.svg}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={!signals.length}
                onClick={() =>
                  downloadBlob(
                    new Blob([waveJson(signals)], { type: "application/json" }),
                    "timing-diagram.json"
                  )
                }
              >
                <Download aria-hidden="true" />
                {messages.wavejson}
              </Button>
            </div>
          </div>

          {signals.length ? (
            <>
              <div
                role="region"
                aria-labelledby={`${id}-diagram`}
                className="overflow-x-auto focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                dir="ltr"
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allows keyboard scrolling along the timing axis.
                tabIndex={0}
              >
                <TimingDiagram
                  signals={signals}
                  label={messages.diagram}
                  timeLabel={messages.time}
                  svgRef={svg}
                />
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-3 py-2 text-xs text-muted-foreground sm:px-4">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-4 rounded-sm border border-dotted border-current bg-muted-foreground/15"
                  />
                  {messages.unknown}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="w-4 border-t border-dashed border-current"
                  />
                  {messages.impedance}
                </span>
              </div>
            </>
          ) : (
            <p
              role="status"
              className="px-4 py-8 text-center text-sm text-muted-foreground"
            >
              {messages.empty}
            </p>
          )}
        </section>
      </div>
    </ExpandableWorkspace>
  )
}

export type { Messages }
