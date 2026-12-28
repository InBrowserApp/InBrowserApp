import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  convertRound,
  symbols,
  shapes,
  lengths,
  type Shape,
  type Round,
  type Field,
  type Dimensions,
  type Measurement,
} from "@workspace/solid-dimensions"
import { Diagram } from "./solid-diagram"
type Labels = Record<
  | Shape
  | Field
  | "shape"
  | "measure"
  | "unit"
  | "example"
  | "clear"
  | "invalid",
  string
>
const selectClass =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm"
function dimensions(example: boolean, exampleHeight: string): Dimensions {
  const cm = (text: string): Measurement => ({
    text: example ? text : "",
    unit: "cm",
  })
  return {
    length: cm("40"),
    width: cm("30"),
    height: cm(exampleHeight),
    side: cm("10"),
    diameter: cm("10"),
    radius: cm("5"),
  }
}

export function useSolidInput(initialShape: Shape, exampleHeight: string) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [shape, setShape] = useState(initialShape)
  const [round, setRound] = useState<Round>("diameter")
  const [input, setInput] = useState(() => dimensions(true, exampleHeight))
  return {
    shape,
    setShape,
    round,
    setRound,
    input,
    setInput,
    ready,
    exampleHeight,
  }
}
export function SolidFields({
  lang,
  messages: m,
  state,
  fields,
  errors,
  hint,
  showSlant = false,
}: {
  lang: string
  messages: Labels
  state: ReturnType<typeof useSolidInput>
  fields: Field[]
  errors: Field[]
  hint?: string
  showSlant?: boolean
}) {
  const id = useId()
  const {
    shape,
    setShape,
    round,
    setRound,
    input,
    setInput,
    ready,
    exampleHeight,
  } = state
  const blank = fields.every((key) => !input[key].text.trim())
  const circular = fields.includes(round)
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id + "shape"} className="font-medium">
          {m.shape}
        </label>
        <Button
          variant="ghost"
          size="sm"
          className="min-h-9"
          onClick={() => {
            const next = { ...input }
            const defaults = dimensions(blank, exampleHeight)
            for (const key of fields) next[key] = defaults[key]
            setInput(next)
            document.getElementById(id + fields[0])?.focus()
          }}
        >
          {blank ? <BookOpen /> : <Eraser />}
          {blank ? m.example : m.clear}
        </Button>
      </div>
      <select
        id={id + "shape"}
        className={selectClass}
        value={shape}
        onChange={(e) => setShape(e.currentTarget.value as Shape)}
      >
        {shapes.map((k) => (
          <option key={k} value={k}>
            {m[k]}
          </option>
        ))}
      </select>
      <Diagram shape={shape} round={round} showSlant={showSlant} />
      {circular && (
        <div
          role="group"
          aria-label={m.measure}
          className="grid grid-cols-2 gap-2"
        >
          {(["diameter", "radius"] as const).map((k) => (
            <Button
              key={k}
              aria-pressed={k === round}
              className="h-auto min-h-11 whitespace-normal"
              variant={k === round ? "default" : "outline"}
              onClick={() => {
                if (k === round) return
                setInput({
                  ...input,
                  [k]: convertRound(input[round], k, lang),
                })
                setRound(k)
              }}
            >
              {m[k]}
            </Button>
          ))}
        </div>
      )}
      {fields.map((key) => {
        const field = input[key]
        const invalid = errors.includes(key)
        function change(part: Partial<Measurement>) {
          setInput({ ...input, [key]: { ...field, ...part } })
        }
        return (
          <div className="grid min-w-0 gap-1.5 text-sm" key={key}>
            <label htmlFor={id + key} className="font-medium">
              {m[key]} <bdi>({symbols[key]})</bdi>
            </label>
            <div className="grid grid-cols-[minmax(0,1fr)_5rem] gap-2">
              <span className="sr-only" id={id + key + "unit"}>
                {field.unit}
              </span>
              <Input
                id={id + key}
                required
                value={field.text}
                dir="ltr"
                inputMode="decimal"
                autoComplete="off"
                className="h-11 tabular-nums md:text-base"
                aria-invalid={invalid}
                aria-describedby={[
                  id + key + "unit",
                  invalid && id + "error",
                  showSlant && key === "height" && id + "hint",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onChange={(e) =>
                  change({
                    text: e.currentTarget.value.replace(
                      /\p{Bidi_Control}/gu,
                      ""
                    ),
                    converted: undefined,
                  })
                }
              />
              <select
                className={selectClass}
                value={field.unit}
                aria-label={m[key] + " · " + m.unit}
                onChange={(e) =>
                  change({
                    unit: e.currentTarget.value as Measurement["unit"],
                  })
                }
              >
                {Object.keys(lengths).map((unit) => (
                  <option key={unit}>{unit}</option>
                ))}
              </select>
            </div>
          </div>
        )
      })}
      {errors.length > 0 && (
        <p id={id + "error"} role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {hint && (
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </fieldset>
  )
}
