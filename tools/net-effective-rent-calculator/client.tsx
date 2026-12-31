import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, example, type Field, type Known } from "./core/rent"
import type english from "./messages/en.json"

export type Messages = typeof english
const pairs =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-2 [&>div]:grid-rows-subgrid"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function NetEffectiveRentCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  const [known, setKnown] = useState<Known>("regular")
  const [offer, setOffer] = useState(example)
  const { result, errors } = calculate(offer, known, lang)
  const reverse = known === "average"
  const rows = [
    reverse ? "regular" : "average",
    known,
    "savings",
    "rent",
    "feeTotal",
    "total",
    "all",
  ] as const
  const copy = result
    ? [
        m.term + " — " + offer.term,
        ...rows.map((key) => m[key] + " — " + result[key]),
        m.note,
        ...(reverse ? [m.reverse] : []),
      ].join("\n")
    : ""
  function pair(first: Field, second: Field) {
    const keys = [first, second]
    const messages = new Set(keys.map((key) => errors[key]))
    return (
      <div className={pairs}>
        {keys.map((key) => {
          const error = errors[key]
          const name = id + key
          return (
            <div key={name} className="grid min-w-0 gap-2">
              <Label htmlFor={name} className="block leading-snug">
                {m[key === "amount" ? known : key]}
              </Label>
              <Input
                id={name}
                className="h-11 md:text-base"
                dir="ltr"
                autoComplete="off"
                inputMode={key === "term" ? "numeric" : "decimal"}
                value={offer[key]}
                placeholder={
                  key === "term" || key === "amount" ? undefined : "0"
                }
                aria-invalid={!!error}
                aria-describedby={error ? id + first + error : undefined}
                onChange={(e) => setOffer({ ...offer, [key]: e.target.value })}
              />
            </div>
          )
        })}
        {Array.from(
          messages,
          (error) =>
            error && (
              <p
                key={error}
                role="alert"
                id={id + first + error}
                className="col-span-full text-sm text-destructive"
              >
                {m[error]}
              </p>
            )
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        aria-label={m.offer}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid gap-2">
          <h2 className="font-medium">{m.known}</h2>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
            {(["regular", "average"] as const).map((key) => (
              <Button
                key={key}
                type="button"
                size="sm"
                variant={known === key ? "default" : "ghost"}
                className={action + " min-w-0"}
                aria-pressed={known === key}
                onClick={() => setKnown(key)}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        {pair("amount", "term")}
        {pair("free", "credit")}
        <h2 className="border-t pt-4 font-medium">{m.fees}</h2>
        {pair("monthly", "upfront")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          type="button"
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            setKnown("regular")
            setOffer(example)
          }}
        >
          {m.reset}
        </Button>
      </fieldset>
      <section
        aria-label={m.cost}
        className="grid min-w-0 gap-4 rounded-xl border bg-muted/30 p-4 sm:p-5"
      >
        <dl aria-live="polite" className="grid gap-3 tabular-nums">
          {rows.map((key, i) => (
            <div
              key={key}
              className={
                i
                  ? "flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                  : "grid gap-2"
              }
            >
              <dt className="font-medium">{m[key]}</dt>
              <dd
                className={
                  i
                    ? "text-lg font-semibold"
                    : "text-3xl font-semibold sm:text-4xl"
                }
              >
                <bdi dir="ltr">{result?.[key] ?? "—"}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <ToolCopyButton
          className={action + " justify-self-start"}
          variant="default"
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">
          {result ? m.note : Object.keys(errors).length ? null : m.empty}{" "}
          {result && reverse && m.reverse}
        </p>
      </section>
    </div>
  )
}
