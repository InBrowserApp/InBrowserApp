import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, ArrowLeftRight } from "@workspace/ui/icons"
import { alphabet, extra, symbolList, translate, type Mode } from "./core/nato"
import type english from "./messages/en.json"

export type Messages = typeof english

function Chart({
  title,
  entries,
}: {
  title: string
  entries: Record<string, string>
}) {
  return (
    <section className="grid min-w-0 gap-3">
      <h2 className="font-medium">{title}</h2>
      <dl
        dir="ltr"
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-x-4"
      >
        {Object.entries(entries).map(([c, w]) => (
          <div key={c} className="flex items-center gap-2 border-b py-2">
            <dt className="grid size-8 shrink-0 place-items-center rounded-md bg-muted font-mono text-lg font-semibold">
              {c}
            </dt>
            <dd lang="en">{w}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
const examples = { encode: "BJ-07", decode: "Alfa Lima / Bravo X-ray" }

export default function NatoPhoneticAlphabetTranslator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("encode")
  const [inputs, setInputs] = useState({ encode: "", decode: "" })
  const id = useId()
  const input = useRef<HTMLTextAreaElement>(null)
  const text = inputs[mode]
  const [editing, setEditing] = useState(false)
  const result = translate(text, mode, editing)
  const encode = mode === "encode"
  const other = encode ? "decode" : "encode"
  const hint = encode ? m.hint : m.decodeHint
  const error =
    result.error &&
    ("position" in result
      ? m[result.error].replace(
          "{position}",
          result.position.toLocaleString(lang)
        )
      : m[result.error])
  function edit(value: string) {
    setInputs({ ...inputs, [mode]: value })
  }
  return (
    <div className="grid min-w-0 gap-6 [overflow-wrap:anywhere]">
      <fieldset disabled={!ready} className="grid min-w-0 gap-4">
        <fieldset className="grid min-w-0 grid-cols-2 gap-1 rounded-xl border bg-muted/50 p-1">
          <legend className="sr-only">{m.direction}</legend>
          {(["encode", "decode"] as const).map((k) => (
            <label
              key={k}
              className="grid min-h-10 cursor-pointer place-items-center rounded-lg px-2 py-1 text-center text-sm font-medium has-checked:bg-background has-checked:shadow-sm has-focus-visible:outline-2"
            >
              <input
                type="radio"
                name={id}
                className="sr-only"
                checked={mode === k}
                onChange={() => setMode(k)}
              />
              {m[k]}
            </label>
          ))}
        </fieldset>
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor={id}>{encode ? m.text : m.words}</Label>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto min-h-10 max-w-full whitespace-normal"
                onClick={() => {
                  edit(text ? "" : examples[mode])
                  input.current!.focus()
                }}
              >
                {text ? <Eraser /> : <BookOpen />}
                {text ? m.clear : m.example}
              </Button>
            </div>
            <Textarea
              id={id}
              dir="ltr"
              ref={input}
              value={text}
              onFocus={() => setEditing(true)}
              onBlur={() => setEditing(false)}
              onChange={(e) => edit(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={id + "hint"}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              placeholder={examples[mode]}
              className="field-sizing-fixed min-h-28 text-base md:min-h-36 md:text-base"
            />
            <div
              id={id + "hint"}
              className="grid gap-2 text-sm text-muted-foreground"
            >
              {error && (
                <p role="alert" className="text-destructive">
                  {error}
                </p>
              )}
              <p>
                {hint}
                {encode && (
                  <>
                    {" "}
                    <bdi dir="ltr" className="font-mono text-foreground">
                      {symbolList}
                    </bdi>
                  </>
                )}
              </p>
            </div>
          </div>
          <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-medium">{encode ? m.words : m.text}</h2>
              <ToolCopyButton
                key={result.value}
                value={result.value ?? ""}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className="h-auto min-h-10 max-w-full whitespace-normal"
              />
            </div>
            <div
              className="max-h-80 min-h-28 overflow-auto rounded-lg bg-muted/60 p-3 focus-visible:outline-2 focus-visible:outline-offset-2 md:min-h-36"
              role="region"
              aria-label={encode ? m.words : m.text}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll long translations.
              tabIndex={0}
              aria-live="polite"
            >
              {result.value ? (
                <p
                  dir="ltr"
                  lang={encode ? "en" : undefined}
                  className="text-xl leading-relaxed font-medium"
                >
                  {result.value}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {error ? "—" : m.empty}
                </p>
              )}
            </div>
            <Button
              variant="outline"
              className="h-auto min-h-10 justify-self-start whitespace-normal"
              disabled={!result.value}
              onClick={() => {
                setInputs({ ...inputs, [other]: result.value! })
                setMode(other)
                input.current!.focus()
              }}
            >
              <ArrowLeftRight />
              {m.swap}
            </Button>
          </section>
        </div>
      </fieldset>
      <Chart title={m.chart} entries={alphabet} />
      <Chart title={m.extra} entries={extra} />
    </div>
  )
}
