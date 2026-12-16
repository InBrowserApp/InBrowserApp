import {
  type SyntheticEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { RotateCcw, SkipForward } from "@workspace/ui/icons"
import { characters, score } from "./core/score"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function TypingSpeedTest({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const composing = useRef(false)
  const [ready, setReady] = useState(false)
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState<string[]>([])
  const [start, setStart] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const [blocked, setBlocked] = useState(false)
  const passage = m.passages[index]!
  const target = useMemo(() => characters(passage), [passage])
  const done = typed.length >= target.length
  const elapsed = start === null ? 0 : Math.max(0, now - start)
  const { accuracy, cpm, wpm } = score(target, typed, elapsed)

  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (start === null || done) return
    const timer = setInterval(() => setNow(performance.now()), 100)
    return () => clearInterval(timer)
  }, [start, done])

  function begin(time: number) {
    if (start === null) setStart(time)
    setBlocked(false)
  }
  function commit(input: HTMLTextAreaElement) {
    if (done || composing.current) return
    const time = performance.now()
    begin(time)
    setNow(time)
    const next = characters(input.value)
    if (next.length > target.length) {
      next.length = target.length
      input.value = next.join("")
    }
    setTyped(next)
  }
  function block(event: SyntheticEvent) {
    event.preventDefault()
    setBlocked(true)
  }
  function reset(next: number) {
    composing.current = false
    setStart(null)
    setTyped([])
    setBlocked(false)
    setIndex(next)
    editor.current!.value = ""
    editor.current!.focus()
  }

  const highlighted = useMemo(
    () =>
      target.map((char, i) => (
        <span
          key={i}
          className={
            i < typed.length
              ? typed[i] === char
                ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                : "bg-destructive/15 text-destructive underline decoration-2 underline-offset-4 [text-decoration-skip-ink:none]"
              : i === typed.length
                ? "bg-primary text-primary-foreground"
                : ""
          }
        >
          {char}
        </span>
      )),
    [target, typed]
  )
  const showRates = done && elapsed >= 50
  const metrics = [
    [
      m.elapsed,
      (elapsed / 1000).toLocaleString(lang, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }) +
        " " +
        m.seconds,
    ],
    [
      m.progress,
      typed.length.toLocaleString(lang) +
        " / " +
        target.length.toLocaleString(lang),
    ],
    [
      m.accuracy,
      accuracy === null
        ? "—"
        : accuracy.toLocaleString(lang, {
            style: "percent",
            maximumFractionDigits: 1,
          }),
    ],
    ["CPM", showRates ? cpm.toLocaleString(lang) : "—"],
    ["WPM", showRates ? wpm.toLocaleString(lang) : "—"],
  ]
  return (
    <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5">
      <dl className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {metrics.map(([label, value]) => (
          <div key={label} className="grid min-w-0 gap-1">
            <dt className="text-xs text-muted-foreground sm:text-sm">
              {label}
            </dt>
            <dd
              dir="auto"
              className="text-base font-semibold tabular-nums sm:text-lg"
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p role="status" className="text-sm font-medium">
        {done ? m.finished : m.prompt}
      </p>
      <p
        id={id}
        className="rounded-lg bg-muted/60 p-3 text-base leading-relaxed whitespace-pre-wrap sm:p-4 sm:text-lg sm:leading-loose"
      >
        {highlighted}
      </p>
      <Textarea
        ref={editor}
        disabled={!ready}
        readOnly={done}
        aria-label={m.label}
        aria-describedby={id}
        placeholder={m.placeholder}
        className="min-h-28 p-3 leading-relaxed md:text-base"
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        onCompositionStart={() => {
          composing.current = true
          begin(performance.now())
        }}
        onCompositionEnd={(e) => {
          composing.current = false
          commit(e.currentTarget)
        }}
        onChange={(e) => commit(e.currentTarget)}
        onPaste={block}
        onDrop={block}
      />
      {blocked && (
        <p role="alert" className="text-sm text-destructive">
          {m.blocked}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          disabled={!ready}
          variant={done ? "default" : "outline"}
          onClick={() => reset(index)}
          className="h-auto min-h-10 max-w-full whitespace-normal"
        >
          <RotateCcw />
          {m.retry}
        </Button>
        <Button
          type="button"
          disabled={!ready}
          variant="outline"
          onClick={() => reset((index + 1) % m.passages.length)}
          className="h-auto min-h-10 max-w-full whitespace-normal"
        >
          <SkipForward className="rtl:rotate-180" />
          {m.next}
        </Button>
      </div>
    </div>
  )
}
