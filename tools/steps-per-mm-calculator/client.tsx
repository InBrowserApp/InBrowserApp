import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  fields,
  format,
  isCount,
  sample,
  type Field,
  type Mode,
} from "./core/steps"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

export default function StepsPerMmCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(sample)
  const [drive, setDrive] = useState<"belt" | "screw">("belt")
  const [method, setMethod] = useState<"known" | "derive">("known")
  const mode: Mode = drive === "belt" ? "belt" : method
  const result = calculate(input, mode, lang)

  function choices<T extends "belt" | "screw" | "known" | "derive">(
    keys: T[],
    current: T,
    select: (value: T) => void
  ) {
    return (
      <div
        className={
          "grid gap-1 rounded-lg bg-muted p-1 " +
          (keys[0] === "known" ? "sm:grid-cols-2" : "grid-cols-2")
        }
      >
        {keys.map((key) => (
          <Button
            key={key}
            variant={key === current ? "default" : "ghost"}
            className={action + " min-w-0 px-2"}
            aria-pressed={key === current}
            onClick={() => select(key)}
          >
            {m[key]}
          </Button>
        ))}
      </div>
    )
  }
  function field(key: Field) {
    const bad = result.field === key
    const hint =
      key === "full" ? m.fullHint : key === "micro" ? m.microHint : undefined
    return (
      <div key={key} className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]} {!isCount(key) && <bdi dir="ltr">(mm)</bdi>}
        </Label>
        <Input
          ref={key === "full" ? first : undefined}
          required
          dir="ltr"
          autoComplete="off"
          id={id + key}
          inputMode={isCount(key) ? "numeric" : "decimal"}
          value={input[key]}
          className="h-11 min-w-0 md:text-base"
          onChange={(e) =>
            setInput({
              ...input,
              [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
          aria-invalid={bad}
          aria-describedby={
            bad ? id + "error" : hint ? id + key + "hint" : undefined
          }
        />
        {bad && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[result.error]}
          </p>
        )}
        {hint && (
          <p id={id + key + "hint"} className="text-sm text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
    )
  }

  function setting(key: "steps" | "travel", value: number) {
    const plain = format(value, "en")
    return (
      <div className="grid min-w-0 gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m[key]}</h2>
          <ToolCopyButton
            key={plain}
            value={plain}
            ariaLabel={m.copy + " · " + m[key]}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
        </div>
        <bdi
          dir="ltr"
          className="min-w-0 text-2xl font-semibold [overflow-wrap:anywhere] tabular-nums"
        >
          {format(value, lang)} {key === "travel" ? "mm" : ""}
        </bdi>
        {key === "travel" && (
          <code dir="ltr" className="text-sm text-muted-foreground">
            Klipper · rotation_distance
          </code>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        {choices(["belt", "screw"], drive, setDrive)}
        {field("full")}
        {field("micro")}
        {drive === "screw" && (
          <>
            {choices(["known", "derive"], method, setMethod)}
            <p className="text-sm text-muted-foreground">{m.leadHint}</p>
          </>
        )}
        {fields[mode].map(field)}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => setInput(sample)}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInput({
                full: "",
                micro: "",
                pitch: "",
                teeth: "",
                lead: "",
                thread: "",
                starts: "",
              })
              first.current?.focus()
            }}
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel + " bg-muted/20"}>
        <p role="status" className="sr-only">
          {!result.error &&
            [
              m.steps,
              format(result.steps, lang),
              m.travel,
              format(result.travel, lang),
              "mm",
            ].join(" ")}
        </p>
        {result.error ? (
          <>
            <h2 className="font-semibold">{m.steps}</h2>
            <p role="status" className="text-muted-foreground">
              {result.field ? "—" : m[result.error]}
            </p>
          </>
        ) : (
          <>
            {setting("steps", result.steps)}
            <hr />
            {setting("travel", result.travel)}
            <dl>
              {(
                [
                  [m.pulses, format(result.pulses, lang)],
                  [m.resolution, format(result.resolution, lang) + " µm"],
                ] as const
              ).map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-wrap justify-between gap-x-2 border-t py-2.5"
                >
                  <dt>{label}</dt>
                  <dd className="min-w-0 font-medium [overflow-wrap:anywhere] tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {m.note}
            </p>
          </>
        )}
      </section>
    </div>
  )
}
