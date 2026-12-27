import { useId, useState } from "react"
import { PrintReportButton } from "@workspace/ui/components/tool/print-report-button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { readPlayers, rotation } from "./core/rotation"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = "Alex\nSam\nMina\nNoah\nJin\nPriya\nAri\nElena\nLuca"

export default function DoublesRotationGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [text, setText] = useState("")
  const [courts, setCourts] = useState<string | null>(null)
  const [rounds, setRounds] = useState("3")
  const names = readPlayers(text)
  const n = names.length
  const num = new Intl.NumberFormat(lang).format
  const label = (s: string, k: number) => s.replace("{n}", num(k))
  const max = Math.min(8, Math.max(1, Math.floor(n / 4)))
  const c = Number(courts ?? max)
  const invalidNames = n < 4 || n > 32
  const duplicate = new Set(names).size !== n
  const courtError = !Number.isInteger(c) || c < 1 || c > max
  const r = Number(rounds)
  const roundError = !Number.isInteger(r) || r < 1 || r > 32
  const plan =
    invalidNames || duplicate || courtError || roundError
      ? null
      : rotation(n, c, r)
  const list = (ids: number[], separator: string) =>
    ids.map((i) => names[i]).join(separator)
  const schedule = plan?.schedule.map(({ matches, rest }, i) => ({
    title: label(m.round, i + 1),
    courts: matches.map(([a, b], j) => ({
      court: label(m.court, j + 1),
      left: list(a, " + "),
      right: list(b, " + "),
    })),
    rest: list(rest, ", "),
  }))
  const copy = schedule
    ?.map((round) =>
      [
        round.title,
        ...round.courts.map(
          ({ court, left, right }) =>
            court + " · " + left + " " + m.versus + " " + right
        ),
        ...(round.rest ? [m.rest + " · " + round.rest] : []),
      ].join("\n")
    )
    .join("\n\n")
  const draw = schedule?.map(({ title, courts, rest }) => (
    <section
      key={title}
      className="grid min-w-0 gap-2 rounded-xl border p-3 text-sm print:block print:break-inside-avoid print:px-2 print:py-1 print:text-xs"
    >
      <h3 className="font-semibold">{title}</h3>
      {courts.map(({ court, left, right }) => (
        <div
          key={court}
          className="grid min-w-0 grid-cols-[1fr_auto_1fr] items-center gap-x-3 gap-y-1 border-t pt-2 sm:grid-cols-[minmax(6rem,auto)_1fr_auto_1fr] print:grid-cols-[7rem_1fr_auto_1fr] print:py-0.5"
        >
          <span className="col-span-full text-muted-foreground sm:col-span-1 print:col-span-1">
            {court}
          </span>
          <bdi className="text-center font-medium">{left}</bdi>
          <span className="text-muted-foreground">{m.versus}</span>
          <bdi className="text-center font-medium">{right}</bdi>
        </div>
      ))}
      {rest && (
        <p className="border-t pt-2 print:pt-0.5">
          <span className="text-muted-foreground">{m.rest}</span> ·{" "}
          <bdi>{rest}</bdi>
        </p>
      )}
    </section>
  ))
  return (
    <div
      data-tool="doubles-rotation-generator"
      className="grid min-w-0 gap-4 wrap-anywhere"
    >
      <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-6">
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="text-sm font-medium">
              {m.players}
            </label>
            <Button
              variant="outline"
              onClick={() => {
                setText(text ? "" : example)
                setCourts(null)
                setRounds(text ? "3" : "9")
              }}
            >
              {text ? <Eraser /> : <BookOpen />}
              {text ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            id={id}
            rows={6}
            spellCheck={false}
            autoComplete="off"
            dir="auto"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="field-sizing-fixed resize-y md:text-base"
            placeholder={example.split("\n").slice(0, 4).join("\n")}
            aria-invalid={!!text && (invalidNames || duplicate)}
            aria-describedby={id + "hint"}
          />
          <p
            id={id + "hint"}
            className={
              "text-sm " +
              (text && (invalidNames || duplicate)
                ? "text-destructive"
                : "text-muted-foreground")
            }
          >
            {duplicate ? m.duplicate : m.hint}
          </p>
        </div>
        <div className="grid min-w-0 content-start gap-3">
          <p
            role="status"
            className="flex min-h-9 items-center text-sm font-medium"
          >
            {label(m.count, n)}
          </p>
          <div className="grid grid-cols-2 items-end gap-3">
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.courts}
              <Input
                type="number"
                min={1}
                max={max}
                value={courts ?? max}
                onChange={(e) => setCourts(e.target.value)}
                aria-invalid={courtError}
                aria-describedby={courtError ? id + "court" : undefined}
                className="h-11 md:text-base"
              />
            </label>
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              {m.rounds}
              <Input
                type="number"
                min={1}
                max={32}
                value={rounds}
                onChange={(e) => setRounds(e.target.value)}
                aria-invalid={roundError}
                aria-describedby={roundError ? id + "round" : undefined}
                className="h-11 md:text-base"
              />
            </label>
          </div>
          {courtError && (
            <p id={id + "court"} className="text-sm text-destructive">
              {label(m.courtError, max)}
            </p>
          )}
          {roundError && (
            <p id={id + "round"} className="text-sm text-destructive">
              {m.roundError}
            </p>
          )}
          {plan && n > 4 * c + 1 && (
            <p className="text-sm text-muted-foreground">{m.balance}</p>
          )}
          {plan && (
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                key={copy}
                value={copy!}
                variant="default"
                size="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <PrintReportButton label={m.print}>
                <h1 className="mb-3 text-lg font-semibold">{m.schedule}</h1>
                <div className="space-y-1 wrap-anywhere">{draw}</div>
              </PrintReportButton>
            </div>
          )}
        </div>
      </div>
      {plan && (
        <>
          <details className="min-w-0 rounded-xl border px-3 text-sm">
            <summary className="cursor-pointer py-3 font-medium">
              {m.summary}
            </summary>
            <table className="mb-2 w-full table-fixed text-start tabular-nums">
              <thead>
                <tr>
                  <th className="text-start">{m.players}</th>
                  <th>{m.games}</th>
                  <th>{m.partners}</th>
                </tr>
              </thead>
              <tbody>
                {names.map((name, i) => (
                  <tr key={name} className="border-t text-center">
                    <th scope="row" className="py-1.5 text-start font-normal">
                      <bdi>{name}</bdi>
                    </th>
                    <td>{num(plan.games[i]!)}</td>
                    <td>{num(plan.partners[i]!)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
          <h2 className="text-lg font-semibold">{m.schedule}</h2>
          {draw}
        </>
      )}
    </div>
  )
}
