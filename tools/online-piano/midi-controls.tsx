import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Usb } from "@workspace/ui/icons"
import { useMidiInput } from "@workspace/ui/lib/use-midi-input"
import { selectClass } from "./score-result"

import type English from "./messages/en.json"

export function MidiControls({
  messages: m,
  activate,
  receive,
  reset,
}: {
  messages: typeof English
  activate: () => void
  receive: (data: Uint8Array) => void
  reset: () => void
}) {
  const id = useId()
  const input = useMidiInput(receive, reset)

  return (
    <>
      {input.supported && !input.enabled && (
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-10 text-start whitespace-normal"
          disabled={input.enabling}
          onClick={() => {
            activate()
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
      {input.error && (
        <p role="alert" className="basis-full text-sm text-destructive">
          {m.midiError}
        </p>
      )}
    </>
  )
}
