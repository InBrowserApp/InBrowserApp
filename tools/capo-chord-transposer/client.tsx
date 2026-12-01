import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowLeftRight } from "@workspace/ui/icons"
import { transposeProgression, type Spelling } from "./core/transpose"

import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Direction = "toSound" | "toShapes"

const example = {
  toSound: "G   D/F#   Em   C",
  toShapes: "A   E/G#   F#m   D",
}
const frets = Array.from({ length: 25 }, (_, index) => index)
const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm disabled:opacity-50"

export default function CapoChordTransposer({
  messages,
}: {
  messages: Messages
}) {
  const id = useId()
  const [direction, setDirection] = useState<Direction>("toSound")
  const [fret, setFret] = useState(2)
  const [spelling, setSpelling] = useState<Spelling>("sharps")
  const [input, setInput] = useState(example.toSound)
  const toSound = direction === "toSound"
  const converted = transposeProgression(
    input,
    toSound ? fret : -fret,
    spelling
  )
  const { invalid } = converted
  const output = invalid ? "" : converted.output
  const [invalidPrefix, invalidSuffix] = messages.invalid.split("{chord}")

  function useExample() {
    setFret(2)
    setSpelling("sharps")
    setInput(example[direction])
  }

  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 rounded-xl border bg-card p-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] sm:p-5">
        <label className="col-span-2 grid min-w-0 gap-1.5 text-sm font-medium sm:col-span-1">
          <span className="flex items-center gap-1.5">
            <ArrowLeftRight aria-hidden="true" className="size-4 shrink-0" />
            {messages.direction}
          </span>
          <select
            className={selectClass}
            value={direction}
            onChange={(event) => setDirection(event.target.value as Direction)}
          >
            <option value="toSound">{messages.toSound}</option>
            <option value="toShapes">{messages.toShapes}</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {messages.capo}
          <select
            className={selectClass}
            value={fret}
            onChange={(event) => setFret(Number(event.target.value))}
          >
            {frets.map((value) => (
              <option key={value} value={value}>
                {value === 0 ? messages.noCapo : value}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          {messages.spelling}
          <select
            className={selectClass}
            disabled={fret === 0}
            value={spelling}
            onChange={(event) => setSpelling(event.target.value as Spelling)}
          >
            <option value="sharps">{messages.sharps}</option>
            <option value="flats">{messages.flats}</option>
          </select>
        </label>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="grid content-start gap-3 rounded-xl border bg-card p-4">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <label htmlFor={id + "-input"} className="font-medium">
              {toSound ? messages.shapes : messages.sounding}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={useExample}
            >
              {messages.example}
            </Button>
          </div>
          <Textarea
            id={id + "-input"}
            className="font-mono text-base"
            dir="ltr"
            rows={5}
            spellCheck={false}
            autoCapitalize="off"
            aria-describedby={id + "-help"}
            aria-invalid={Boolean(invalid)}
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <p id={id + "-help"} className="text-sm text-muted-foreground">
            {messages.inputHelp}
          </p>
        </div>

        <div className="grid content-start gap-3 rounded-xl border bg-card p-4">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <label htmlFor={id + "-output"} className="font-medium">
              {toSound ? messages.sounding : messages.shapes}
            </label>
            <ToolCopyButton
              size="sm"
              value={output}
              disabled={!output.trim()}
              copyLabel={messages.copy}
              copiedLabel={messages.copied}
            />
          </div>
          <Textarea
            id={id + "-output"}
            className="bg-muted/40 font-mono text-base"
            dir="ltr"
            rows={5}
            spellCheck={false}
            readOnly
            value={output}
          />
          <p role="status" className="text-sm wrap-anywhere text-destructive">
            {invalid && (
              <>
                {invalidPrefix}
                <bdi>{invalid}</bdi>
                {invalidSuffix}
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
