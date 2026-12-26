import { useId, useMemo, useState, useCallback } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Button } from "@workspace/ui/components/ui/button"
import { Sparkles, Eraser } from "@workspace/ui/icons"
import { example, inventory, targets } from "./core/analysis"
import { Results } from "./results"
import type english from "./messages/en.json"

export type Messages = typeof english
const defaultA = "80"
const defaultB = "95"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function AbcInventoryAnalysis({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [text, setText] = useState("")
  const [header, setHeader] = useState(false)
  const [a, setA] = useState(defaultA)
  const [b, setB] = useState(defaultB)
  const hydrate = useCallback((node: HTMLTextAreaElement | null) => {
    if (node?.value) setText(node.value)
  }, [])
  const data = useMemo(
    () => inventory(text, header, lang),
    [text, header, lang]
  )
  const limits = targets(a, b, lang)
  const error =
    data?.error &&
    m[data.error].replace("{n}", data.row?.toLocaleString(lang) ?? "")
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[3fr_2fr] [&_button]:h-auto [&_button]:min-h-10 [&_button]:max-w-full [&_button]:whitespace-normal">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="font-medium" htmlFor={id}>
            {m.input}
          </label>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setText(text ? "" : example)
              setHeader(false)
              if (!text) {
                setA(defaultA)
                setB(defaultB)
              }
            }}
          >
            {text ? <Eraser /> : <Sparkles />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <Textarea
          ref={hydrate}
          id={id}
          dir="ltr"
          className="field-sizing-fixed h-36 font-mono"
          spellCheck={false}
          value={text}
          placeholder={example}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={id + (error ? "err" : "hint")}
        />
        <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={header}
            onChange={(e) => setHeader(e.target.checked)}
          />
          {m.header}
        </label>
        {error && (
          <p role="alert" id={id + "err"} className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <div className={panel}>
        <h2 className="font-medium">{m.targets}</h2>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              ["A", a, setA],
              ["A + B", b, setB],
            ] as const
          ).map(([label, value, set]) => (
            <label
              className="grid min-w-0 gap-2 text-sm font-medium"
              key={label}
            >
              <bdi dir="ltr">{label} (%)</bdi>
              <Input
                className="h-11 md:text-base"
                dir="ltr"
                inputMode="decimal"
                value={value}
                onChange={(e) => set(e.target.value)}
                aria-invalid={!limits}
                aria-describedby={limits ? undefined : id + "limits"}
              />
            </label>
          ))}
        </div>
        {!limits && (
          <p
            id={id + "limits"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalidTargets}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.rule}</p>
      </div>
      {data?.items && limits && (
        <Results
          m={m}
          lang={lang}
          items={data.items}
          total={data.total}
          limits={limits}
        />
      )}
    </div>
  )
}
