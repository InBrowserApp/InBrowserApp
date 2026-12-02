import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { ChevronDown, Plus, Undo2 } from "@workspace/ui/icons"
import { useId, useState } from "react"

import { CircuitBoard } from "./components/circuit-board"
import { interpolate, signalTone } from "./components/signals"
import type { Circuit, InputPin, Part } from "./core/circuit"
import {
  addComponent,
  changeWire,
  partTypes,
  removeComponent,
  simulate,
  toggleInput,
} from "./core/circuit"
import { examples } from "./core/examples"
import type english from "./messages/en.json"

type Messages = typeof english
type Selection = { source: number; blocked: boolean } | { pin: InputPin } | null

const selectClass =
  "h-9 max-w-full rounded-md border border-input bg-background px-2 text-sm shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

export default function Client({ messages }: { messages: Messages }) {
  const [timeline, setTimeline] = useState<Circuit[]>([examples.half])
  const [part, setPart] = useState<Part>("and")
  const [selection, setSelection] = useState<Selection>(null)
  const componentId = useId()
  const circuit = timeline.at(-1)!
  const connection = selection && "source" in selection ? selection : null
  const source = connection?.source ?? null
  const pin = selection && "pin" in selection ? selection.pin : null
  const byId = new Map(circuit.map((part) => [part.id, part]))
  const readings = simulate(circuit)
  const outputs = circuit.filter(({ part }) => part === "output")

  function clearSelection() {
    setSelection(null)
  }

  function commit(next: Circuit) {
    setTimeline([...timeline, next])
    clearSelection()
  }

  function chooseSource(id: number) {
    setSelection(id === source ? null : { source: id, blocked: false })
  }

  function choosePin(target: InputPin) {
    const previous = byId.get(target.id)!.pins[target.index]
    if (source === null) {
      setSelection(previous === null ? null : { pin: target })
      return
    }
    if (previous === source) {
      clearSelection()
      return
    }
    const next = changeWire(circuit, target, source)
    if (next) commit(next)
    else setSelection({ source, blocked: true })
  }

  let status = messages.hint
  if (connection) {
    status = connection.blocked
      ? messages.cycle
      : interpolate(messages.from, { node: byId.get(connection.source)!.label })
  } else if (pin) {
    const target = byId.get(pin.id)!
    const from = byId.get(target.pins[pin.index]!)!
    status = interpolate(messages.wire, {
      source: from.label,
      target: interpolate(messages.inputPin, {
        node: target.label,
        pin: pin.index + 1,
      }),
    })
  }

  return (
    <div
      role="group"
      className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm"
      onKeyDown={(event) => {
        if (event.key === "Escape") clearSelection()
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b p-3 sm:p-4">
        <form
          className="flex min-w-0 items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            commit(addComponent(circuit, part))
          }}
        >
          <div className="grid min-w-0 gap-1">
            <label htmlFor={componentId} className="text-sm font-medium">
              {messages.component}
            </label>
            <select
              id={componentId}
              className={selectClass}
              value={part}
              onChange={(event) => setPart(event.target.value as Part)}
            >
              {partTypes.map((part) => (
                <option key={part} value={part}>
                  {messages.parts[part]}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit">
            <Plus aria-hidden="true" />
            {messages.add}
          </Button>
        </form>

        <div className="flex min-w-0 flex-wrap items-end gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                {messages.example}
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-max max-w-[calc(100vw-2rem)]">
              {(Object.keys(examples) as (keyof typeof examples)[]).map(
                (id) => (
                  <DropdownMenuItem
                    key={id}
                    onSelect={() => commit(examples[id])}
                  >
                    {messages.examples[id]}
                  </DropdownMenuItem>
                )
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="outline"
            disabled={timeline.length === 1}
            onClick={() => {
              setTimeline(timeline.slice(0, -1))
              clearSelection()
            }}
          >
            <Undo2 aria-hidden="true" />
            {messages.undo}
          </Button>
        </div>
      </div>

      <div className="flex min-h-13 flex-wrap items-center justify-between gap-2 border-b px-3 py-2 sm:px-4">
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
        {selection && (
          <div className="flex flex-wrap items-center gap-1">
            {pin && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => commit(changeWire(circuit, pin, null)!)}
              >
                {messages.disconnect}
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={clearSelection}>
              {messages.cancel}
            </Button>
          </div>
        )}
        {!!outputs.length && (
          <div
            aria-live="polite"
            className="flex flex-wrap items-center gap-1.5"
          >
            {outputs.map(({ id, label }) => {
              const signal = readings.get(id)!.signal
              return (
                <output
                  key={id}
                  aria-label={interpolate(messages.outputValue, {
                    node: label,
                  })}
                  className={`rounded-md border bg-muted/35 px-2 py-1 font-mono text-xs font-medium ${signalTone(signal)}`}
                >
                  <bdi>
                    {label} ={" "}
                    {signal === null ? (
                      <>
                        <span aria-hidden="true">–</span>
                        <span className="sr-only">{messages.unknown}</span>
                      </>
                    ) : (
                      signal
                    )}
                  </bdi>
                </output>
              )
            })}
          </div>
        )}
      </div>

      <CircuitBoard
        circuit={circuit}
        readings={readings}
        source={source}
        connectedPin={pin}
        messages={messages}
        onSource={chooseSource}
        onPin={choosePin}
        onToggle={(id) => setTimeline([...timeline, toggleInput(circuit, id)])}
        onRemove={(id) => commit(removeComponent(circuit, id))}
      />
    </div>
  )
}

export type { Messages }
