import {
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
  useId,
  useMemo,
} from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Play, RotateCcw, SkipForward } from "@workspace/ui/icons"
import { counts, speed } from "./core/rsp"
import type english from "./messages/en.json"
export type Messages = typeof english
type Phase = "idle" | "reading" | "quiz" | "result"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
function Metrics({ rows }: { rows: [string, string][] }) {
  return (
    <dl
      className={`grid grid-cols-2 gap-x-4 gap-y-1 rounded-lg bg-muted p-4 ${rows.length === 3 ? "sm:grid-cols-3" : ""}`}
    >
      {rows.map(([label, value]) => (
        <div key={label} className="row-span-2 grid grid-rows-subgrid">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function ReadingSpeedTest({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  const [phase, setPhase] = useState<Phase>("idle")
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const start = useRef(0)
  const [elapsed, setElapsed] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()
  const passage = m.passages[index]!
  const { questions } = passage
  const reading = phase === "reading"
  const done = phase === "result"
  const stats = useMemo(
    () =>
      ready && typeof Intl.Segmenter === "function"
        ? counts(passage.paragraphs, lang)
        : null,
    [ready, passage, lang]
  )
  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (!reading) return
    const timer = setInterval(
      () => setElapsed(performance.now() - start.current),
      250
    )
    return () => clearInterval(timer)
  }, [reading])
  const focusPanel = useRef(false)
  useLayoutEffect(() => {
    if (!focusPanel.current) return
    focusPanel.current = false
    panel.current?.focus({ preventScroll: true })
    panel.current?.scrollIntoView({ block: "start" })
  }, [phase, index])
  function enter(next: Phase) {
    focusPanel.current = true
    setPhase(next)
  }
  function reset(other: boolean) {
    if (other) setIndex((index + 1) % m.passages.length)
    setAnswers({})
    setElapsed(0)
    enter("idle")
  }
  const number = new Intl.NumberFormat(lang)
  const seconds =
    (elapsed / 1000).toLocaleString(lang, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }) +
    " " +
    m.seconds
  const correct = questions.filter((q, i) => answers[i] === q.correct).length
  const heading = phase === "quiz" ? m.quiz : done ? m.result : passage.title
  if (ready && !stats) return <p role="alert">{m.unsupported}</p>
  return (
    <div
      ref={panel}
      tabIndex={-1}
      aria-labelledby={id}
      role="region"
      className="mx-auto grid w-full max-w-3xl min-w-0 scroll-mt-20 gap-5 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={id} className="text-xl font-semibold" aria-live="polite">
          {heading}
        </h2>
        {reading && (
          <span role="timer" className="text-sm tabular-nums">
            {seconds}
          </span>
        )}
      </div>
      {phase === "idle" ? (
        <>
          <p>{m.intro}</p>
          <Metrics
            rows={[
              [m.words, stats ? number.format(stats.words) : "—"],
              [m.characters, stats ? number.format(stats.characters) : "—"],
            ]}
          />
        </>
      ) : reading ? (
        <div className="grid gap-4 text-lg leading-relaxed">
          {passage.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      ) : (
        stats && (
          <>
            <Metrics
              rows={[
                [m.wpm, number.format(speed(stats.words, elapsed))],
                [m.cpm, number.format(speed(stats.characters, elapsed))],
                [m.time, seconds],
              ]}
            />
            {done ? (
              <p className="font-medium">
                {m.score}{" "}
                <bdi>
                  {correct} / {questions.length}
                </bdi>
              </p>
            ) : (
              <p className="text-muted-foreground">{m.quizHint}</p>
            )}
            {questions.map((q, i) =>
              done ? (
                <div key={q.prompt} className="grid gap-1 border-t pt-4">
                  <h3 className="font-medium">{q.prompt}</h3>
                  {answers[i] !== q.correct && (
                    <p>
                      {m.yours} — {q.options[answers[i]!]}
                    </p>
                  )}
                  <p className="text-muted-foreground">
                    {answers[i] === q.correct ? m.correct : m.answer} —{" "}
                    {q.options[q.correct]}
                  </p>
                </div>
              ) : (
                <fieldset className="grid min-w-0 gap-2" key={q.prompt}>
                  <legend className="mb-2 font-medium">{q.prompt}</legend>
                  {q.options.map((option, j) => (
                    <label
                      key={option}
                      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 has-checked:border-foreground has-checked:bg-muted"
                    >
                      <input
                        type="radio"
                        className="size-4 shrink-0 accent-foreground dark:scheme-dark"
                        name={id + i}
                        checked={answers[i] === j}
                        onChange={() => setAnswers({ ...answers, [i]: j })}
                      />
                      {option}
                    </label>
                  ))}
                </fieldset>
              )
            )}
          </>
        )
      )}
      <div className="flex flex-wrap gap-2">
        {phase === "idle" && (
          <Button
            className={action}
            disabled={!ready}
            onClick={() => {
              start.current = performance.now()
              enter("reading")
            }}
          >
            <Play />
            {m.start}
          </Button>
        )}
        {reading && (
          <Button
            className={action}
            disabled={elapsed < 2000}
            onClick={() => {
              setElapsed(performance.now() - start.current)
              enter("quiz")
            }}
          >
            {m.finish}
          </Button>
        )}
        {phase === "quiz" && (
          <Button
            className={action}
            disabled={questions.some((_, i) => answers[i] === undefined)}
            onClick={() => enter("result")}
          >
            {m.check}
          </Button>
        )}
        {done && (
          <Button className={action} onClick={() => reset(false)}>
            <RotateCcw />
            {m.retry}
          </Button>
        )}
        {reading || phase === "quiz" ? (
          <Button
            variant="outline"
            className={action}
            onClick={() => reset(false)}
          >
            {m.cancel}
          </Button>
        ) : (
          <Button
            variant="outline"
            disabled={!ready}
            className={action}
            onClick={() => reset(true)}
          >
            <SkipForward className="rtl:rotate-180" />
            {m.next}
          </Button>
        )}
      </div>
    </div>
  )
}
