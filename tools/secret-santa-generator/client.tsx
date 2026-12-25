import { useState, useId } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Gift, Plus, X } from "@workspace/ui/icons"
import { draw, roster, type Pair } from "./core/draw"
import { Results } from "./results"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = "Alex\nSam\nNoah\nMaya\nLeo\nPriya"
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

function Exclusions({
  names,
  pairs,
  change,
  m,
}: {
  names: string[]
  pairs: Pair[]
  change: (pairs: Pair[]) => void
  m: Messages
}) {
  const [chosen, setChosen] = useState("")
  const first = names.includes(chosen) ? chosen : names[0]!
  const options = names.filter(
    (n) => n !== first && !pairs.some((p) => p.includes(first) && p.includes(n))
  )
  const [other, setOther] = useState("")
  const second = options.includes(other) ? other : ""
  return (
    <div className="grid min-w-0 gap-3">
      <details>
        <summary className="cursor-pointer py-2 text-sm font-medium">
          {m.exclusions}
        </summary>
        <div className="grid min-w-0 gap-3">
          <p className="mt-1 text-sm text-muted-foreground">{m.explain}</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: m.first, value: first, list: names, update: setChosen },
              {
                label: m.second,
                value: second,
                list: options,
                update: setOther,
              },
            ].map(({ label, value, list, update }) => (
              <label
                key={label}
                className="flex min-w-0 flex-col justify-between gap-1.5 text-sm font-medium"
              >
                {label}
                <select
                  className={selectClass}
                  value={value}
                  dir="auto"
                  disabled={!list.length}
                  onChange={(e) => update(e.target.value)}
                >
                  {!value && (
                    <option disabled value="">
                      —
                    </option>
                  )}
                  {list.map((n) => (
                    <option key={n} value={n} dir="auto">
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <Button
            variant="outline"
            disabled={!second}
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => {
              change([...pairs, [first, second]])
              setOther("")
            }}
          >
            <Plus />
            {m.add}
          </Button>
        </div>
      </details>
      {pairs.map(([a, b], i) => (
        <div
          key={i}
          className="flex min-w-0 items-center justify-between gap-2 rounded-lg bg-muted py-1 ps-3 pe-1 text-sm"
        >
          <span>
            <bdi>{a}</bdi> ↔ <bdi>{b}</bdi>
          </span>
          <Button
            size="icon"
            variant="ghost"
            aria-label={m.remove + " " + a + " ↔ " + b}
            onClick={() => change(pairs.filter((_, j) => j !== i))}
          >
            <X />
          </Button>
        </div>
      ))}
    </div>
  )
}

export default function SecretSantaGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [text, setText] = useState("")
  const [excluded, setPairs] = useState<Pair[]>([])
  const [result, setResult] = useState<Map<string, string> | null>()
  const { names = [], pairs = [], error } = roster(text, excluded)
  const valid = names.length >= 3
  function change(next: Pair[]) {
    setPairs(next)
    setResult(undefined)
  }
  function edit(value: string) {
    setText(value)
    if (!value.trim()) setPairs([])
    setResult(undefined)
  }
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-5 [overflow-wrap:anywhere] sm:p-6">
        {result ? (
          <Results
            names={names}
            assignments={result}
            m={m}
            lang={lang}
            end={() => setResult(undefined)}
          />
        ) : (
          <div className="grid min-w-0 items-start gap-5 md:grid-cols-2 md:gap-8">
            <div className="grid min-w-0 gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={id} className="text-sm font-medium">
                  {m.names}
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto min-h-9 max-w-full whitespace-normal"
                  onClick={() => edit(text ? "" : example)}
                >
                  {text ? <Eraser /> : <BookOpen />}
                  {text ? m.clear : m.example}
                </Button>
              </div>
              <Textarea
                id={id}
                autoComplete="off"
                spellCheck={false}
                dir="auto"
                className="field-sizing-fixed min-h-44 resize-y [unicode-bidi:plaintext] md:text-base"
                placeholder={example}
                value={text}
                onChange={(e) => edit(e.target.value)}
                aria-invalid={!!error}
                aria-describedby={id + "hint"}
              />
              <div id={id + "hint"} className="text-sm text-muted-foreground">
                {error && (
                  <p role="alert" className="mb-1 text-destructive">
                    {m[error]}
                  </p>
                )}
                {m.hint}
              </div>
            </div>
            <div className="grid min-w-0 gap-4 md:pt-2">
              {valid ? (
                <Exclusions names={names} pairs={pairs} change={change} m={m} />
              ) : (
                <div className="grid justify-items-center gap-3 rounded-xl bg-muted/50 p-6 text-center">
                  <Gift
                    className="size-10 text-muted-foreground"
                    strokeWidth={1.5}
                  />
                  <p className="max-w-xs text-sm text-muted-foreground">
                    {m.trust}
                  </p>
                </div>
              )}
              {result === null && (
                <p className="text-sm text-destructive" role="alert">
                  {m.impossible}
                </p>
              )}
              <Button
                className="h-auto min-h-11 whitespace-normal"
                disabled={!valid}
                onClick={() => setResult(draw(names, pairs))}
              >
                <Gift />
                {m.draw}
              </Button>
              <p className="text-sm text-muted-foreground">{m.local}</p>
            </div>
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
