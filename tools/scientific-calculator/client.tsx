import { useEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import type { Decimal } from "decimal.js"
import { calculate, normalize } from "./core/calculate"
import type english from "./messages/en.json"

export type Messages = typeof english
const keys = [
  "sin",
  "cos",
  "tan",
  "ln",
  "log",
  "asin",
  "acos",
  "atan",
  "√",
  "x²",
  "π",
  "e",
  "xʸ",
  "(",
  ")",
  "7",
  "8",
  "9",
  "÷",
  "⌫",
  "4",
  "5",
  "6",
  "×",
  "AC",
  "1",
  "2",
  "3",
  "−",
  "Ans",
  "0",
  ".",
  "!",
  "+",
  "=",
]
const inserts: Record<string, string> = { "√": "sqrt(", "x²": "^2", xʸ: "^" }
const labels: Record<string, keyof Messages> = {
  "⌫": "back",
  AC: "clear",
  "=": "equals",
  Ans: "answer",
  xʸ: "power",
  "x²": "square",
  "√": "sqrt",
  "!": "factorial",
}

export default function ScientificCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const input = useRef<HTMLInputElement>(null)
  const [ready, setReady] = useState(false)
  const [text, setText] = useState("")
  const [degrees, setDegrees] = useState(true)
  const [answer, setAnswer] = useState<Decimal>()
  const [result, setResult] = useState<ReturnType<typeof calculate>>()
  const point = new Intl.NumberFormat(lang)
    .formatToParts(1.5)
    .find((part) => part.type === "decimal")!.value
  const display = result?.display?.replace(".", point) ?? ""
  useEffect(() => setReady(true), [])
  function edit(value: string) {
    setText(value)
    setResult(undefined)
  }
  function solve() {
    if (display || !text.trim()) return
    const next = calculate(text, degrees, answer)
    setResult(next)
    if (next.value) setAnswer(next.value)
  }
  function press(key: string) {
    if (key === "=") return solve()
    if (key === "AC") {
      edit("")
      return
    }
    const field = input.current!
    let start = field.selectionStart!
    const end = field.selectionEnd!
    let insert =
      inserts[key] ??
      (key === "." ? point : /^[a-z]{2,}$/.test(key) ? key + "(" : key)
    if (key === "⌫") {
      if (start === end) start = Math.max(0, start - 1)
      insert = ""
    } else if (display && start === end && end === text.length) {
      start = 0
      if (
        ["+", "−", "-", "*", "/", "^", "×", "÷", "!", "xʸ", "x²"].includes(key)
      )
        insert = "Ans" + insert
    }
    const caret = start + insert.length
    field.value = text.slice(0, start) + insert + text.slice(end)
    field.setSelectionRange(caret, caret)
    edit(field.value)
    if (caret === field.value.length) field.scrollLeft = field.scrollWidth
  }
  return (
    <fieldset
      disabled={!ready}
      className="mx-auto grid w-full max-w-xl min-w-0 gap-3 rounded-xl border bg-card p-3 [overflow-wrap:anywhere] sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex min-w-0 rounded-lg bg-muted p-1">
          {[true, false].map((mode) => (
            <Button
              key={String(mode)}
              variant={mode === degrees ? "outline" : "ghost"}
              aria-pressed={mode === degrees}
              className="h-auto min-h-10 min-w-0 whitespace-normal"
              onClick={() => {
                if (degrees !== mode) {
                  setDegrees(mode)
                  setResult(undefined)
                }
              }}
            >
              {mode ? m.degrees : m.radians}
            </Button>
          ))}
        </div>
        <ToolCopyButton
          key={display}
          size="icon-sm"
          className="size-10"
          value={display}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
      <div
        dir="ltr"
        className="grid min-w-0 gap-2 rounded-lg border bg-background p-2"
      >
        <Input
          ref={input}
          aria-label={m.expression}
          aria-invalid={!!result?.error}
          className="h-12 min-w-0 text-right font-mono text-lg md:text-xl"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="sin(30) + 2^3"
          value={text}
          onChange={(e) => edit(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === "Enter" || e.key === "=") {
              e.preventDefault()
              solve()
            } else if (e.key === "Escape") edit("")
            else if (
              display &&
              !e.ctrlKey &&
              !e.metaKey &&
              !e.altKey &&
              /^[0-9+*/^!.-]$/.test(normalize(e.key))
            ) {
              e.preventDefault()
              press(e.key)
            }
          }}
        />
        <output
          aria-label={m.result}
          className="min-h-10 px-2 text-right text-2xl font-semibold tabular-nums sm:text-3xl"
        >
          {display || "—"}
        </output>
      </div>
      {result?.error ? (
        <p role="alert" className="text-sm text-destructive">
          {m[result.error]}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      )}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2" dir="ltr">
        {keys.map((key, i) => (
          <Button
            key={key}
            disabled={key === "Ans" && !answer}
            aria-label={labels[key] ? m[labels[key]] : undefined}
            variant={
              key === "="
                ? "default"
                : /^[0-9.]$/.test(key)
                  ? "outline"
                  : "secondary"
            }
            className={
              "h-11 min-w-0 px-0 sm:h-12 " +
              (i < 15 || key === "Ans" || key === "AC"
                ? "text-sm sm:text-base"
                : "text-lg")
            }
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => press(key)}
          >
            {key === "." ? point : key}
          </Button>
        ))}
      </div>
    </fieldset>
  )
}
