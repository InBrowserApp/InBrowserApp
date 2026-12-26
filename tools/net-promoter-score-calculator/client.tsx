import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { calculate, groups, maxCount, ranges, type Counts } from "./score"
import type english from "./messages/en.json"
export type Messages = typeof english
const empty = { promoters: "", passives: "", detractors: "" }
const example = { promoters: "60", passives: "25", detractors: "15" }
const sampleRatings = "10\n9\n7\n6\n10\n8\n9\n0\n10\n9"
const action = "min-h-11 h-auto min-w-0 whitespace-normal"
export default function NetPromoterScoreCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<"counts" | "ratings">("counts")
  const [counts, setCounts] = useState<Counts>(empty)
  const [ratings, setRatings] = useState("")
  const paste = mode === "ratings"
  const filled = paste ? !!ratings : Object.values(counts).some(Boolean)
  const { errors, result, badRating } = calculate(
    paste ? ratings : counts,
    lang
  )
  const zero = !paste && filled && !errors.length && !result
  const score = result?.score.toLocaleString(lang, {
    signDisplay: "exceptZero",
  })
  const rows = (["total", ...groups] as const).map((key) => {
    if (!result) return { key, value: "—" }
    if (key === "total")
      return { key, value: result.total.toLocaleString(lang) }
    const n = result.counts[key]
    const share = (n / result.total).toLocaleString(lang, {
      style: "percent",
      maximumFractionDigits: 2,
    })
    return { key, value: n.toLocaleString(lang) + " (" + share + ")" }
  })
  const copy = result
    ? [
        m.score + ": " + score,
        ...rows.map(({ key, value }) => m[key] + ": " + value),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["counts", "ratings"] as const).map((key) => (
            <Button
              key={key}
              aria-pressed={mode === key}
              variant={mode === key ? "default" : "ghost"}
              className={action}
              onClick={() => setMode(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        {paste ? (
          <div className="grid gap-2">
            <Label htmlFor={id + "ratings"} className="leading-snug">
              {m.ratingsLabel}
            </Label>
            <Textarea
              id={id + "ratings"}
              dir="ltr"
              spellCheck={false}
              className="h-56 font-mono md:text-base"
              placeholder={"10\n9\n7\n6"}
              value={ratings}
              onChange={(e) => setRatings(e.target.value)}
              aria-invalid={!!badRating}
              aria-describedby={id + (badRating ? "ratingError" : "hint")}
            />
            <p
              className="text-sm text-destructive empty:sr-only"
              aria-live="polite"
              id={id + "ratingError"}
            >
              {badRating && (
                <>
                  {m.invalidRating}: <bdi>{badRating}</bdi>
                </>
              )}
            </p>
          </div>
        ) : (
          groups.map((key) => {
            const fieldId = id + key
            const invalid = errors.includes(key)
            return (
              <div className="grid min-w-0 gap-1.5" key={key}>
                <Label className="block leading-snug" htmlFor={fieldId}>
                  {m[key]}{" "}
                  <bdi dir="ltr" className="text-muted-foreground">
                    ({ranges[key]})
                  </bdi>
                </Label>
                <Input
                  id={fieldId}
                  className="h-11 md:text-base"
                  inputMode="numeric"
                  autoComplete="off"
                  dir="ltr"
                  placeholder="0"
                  value={counts[key]}
                  onChange={(e) =>
                    setCounts({ ...counts, [key]: e.target.value })
                  }
                  aria-invalid={invalid}
                  aria-describedby={invalid ? fieldId + "Error" : id + "hint"}
                />
                <p
                  className="text-sm text-destructive empty:sr-only"
                  aria-live="polite"
                  id={fieldId + "Error"}
                >
                  {invalid &&
                    m.invalidCount.replace(
                      "{max}",
                      maxCount.toLocaleString(lang)
                    )}
                </p>
              </div>
            )
          })
        )}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {paste ? m.ratingsHint : m.countsHint}
        </p>
        {zero && (
          <p role="alert" className="text-sm text-destructive">
            {m.noResponses}
          </p>
        )}
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            if (paste) setRatings(filled ? "" : sampleRatings)
            else setCounts(filled ? empty : example)
          }}
        >
          {filled ? m.clear : m.example}
        </Button>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-5">
        <dl
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4 tabular-nums"
        >
          <div className="grid gap-1 border-b pb-4">
            <dt className="font-medium">{m.score}</dt>
            <dd className="text-3xl font-semibold">
              <bdi dir="ltr">{score ?? "—"}</bdi>
            </dd>
          </div>
          {rows.map(({ key, value }) => (
            <div
              key={key}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
            >
              <dt className="text-sm text-muted-foreground">{m[key]}</dt>
              <dd className="font-medium">
                <bdi dir="ltr">{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          key={copy}
          size="default"
          className={action}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
