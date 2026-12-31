import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  maximum,
  pitch,
  type Field,
  type Unit,
} from "./core/chain"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const hint = "text-sm text-muted-foreground"

export default function BikeChainLengthCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const [unit, setUnit] = useState<Unit>("mm")
  const [source, setSource] = useState<Unit>("mm")
  const [extra, setExtra] = useState(2)
  const { display, errors, path, stock } = calculate(input, source, unit, lang)
  const number = (n: number) =>
    n.toLocaleString(lang, { maximumFractionDigits: 2 })
  const count = (n: number) => m.links.replace("{n}", number(n))
  const pairedLinks = path ? count(path.paired) : ""
  const total = path ? path.paired + extra : 0
  const difference = stock - total
  const comparison = !stock
    ? ""
    : difference === 0
      ? m.exact
      : (difference > 0 ? m.surplus : m.short) +
        " · " +
        number(Math.abs(difference))
  const length = number(total * pitch) + " mm · " + number(total / 2) + " in"
  const copy = path
    ? [
        m.stay + " · " + input.stay.trim() + " " + source,
        m.front + " · " + number(path.front),
        m.rear + " · " + number(path.rear),
        m.loop + " · " + pairedLinks,
        m.extra + " · " + number(extra),
        m.result + " · " + count(total),
        length,
        ...(stock ? [m.stock + " · " + number(stock), comparison] : []),
        m.note,
      ].join("\n")
    : ""
  function field(key: Field) {
    const error = errors[key]
    const name = id + key
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label htmlFor={name} className="self-end text-sm font-medium">
          {m[key]}
          {key === "stay" && " (" + unit + ")"}
        </label>
        <div className="grid min-w-0 content-start gap-1.5">
          <Input
            id={name}
            dir="ltr"
            className="h-11 tabular-nums md:text-base"
            autoComplete="off"
            inputMode={key === "stay" ? "decimal" : "numeric"}
            value={key === "stay" ? display : input[key]}
            aria-invalid={!!error}
            aria-describedby={error ? name + "error" : undefined}
            onChange={(e) => {
              if (key === "stay") setSource(unit)
              setInput({ ...input, [key]: e.target.value })
            }}
          />
          {error && (
            <p
              id={name + "error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m[error].replace(
                "{max}",
                maximum[unit].toLocaleString(lang, { useGrouping: false }) +
                  " " +
                  unit
              )}
            </p>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.setup}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput(example)
              setSource("mm")
              setUnit("mm")
              setExtra(2)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-1.5">
          {field("stay")}
          <div
            role="group"
            aria-label={m.unit}
            className="col-start-2 row-start-2 flex gap-1"
          >
            {(["mm", "in"] as const).map((u) => (
              <Button
                key={u}
                variant={unit === u ? "default" : "outline"}
                aria-pressed={unit === u}
                className="h-11 min-w-11"
                onClick={() => {
                  if (errors.stay === "stayError" && unit !== u)
                    setInput({ ...input, stay: "" })
                  setUnit(u)
                }}
              >
                {u}
              </Button>
            ))}
          </div>
        </div>
        <p className={hint}>{m.measure}</p>
        <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-1.5">
          {field("front")}
          {field("rear")}
        </div>
        <div className="grid min-w-0 gap-2">
          <span className="text-sm font-medium" id={id + "extra"}>
            {m.extra}
          </span>
          <div
            role="group"
            aria-labelledby={id + "extra"}
            className="grid grid-cols-3 gap-2"
            dir="ltr"
          >
            {[2, 4, 6].map((n) => (
              <Button
                key={n}
                className="h-11"
                aria-pressed={extra === n}
                variant={extra === n ? "default" : "outline"}
                onClick={() => setExtra(n)}
              >
                +{number(n)}
              </Button>
            ))}
          </div>
          <p className={hint}>{m.allowance}</p>
        </div>
        {field("stock")}
      </section>
      <section className={panel}>
        <h2 className="font-medium">{m.result}</h2>
        <div role="status" className="grid min-w-0 grid-cols-1 gap-3">
          {path ? (
            <>
              <strong className="text-3xl tabular-nums">{count(total)}</strong>
              <Diagram {...path} />
              <div className={bar}>
                <span>{m.loop}</span>
                <bdi className="font-medium">{pairedLinks}</bdi>
              </div>
              <div className={bar}>
                <span>{m.extra}</span>
                <bdi dir="ltr" className="font-medium">
                  +{number(extra)}
                </bdi>
              </div>
              <div className={bar}>
                <span>{m.length}</span>
                <bdi dir="ltr" className="font-medium">
                  {length}
                </bdi>
              </div>
              {comparison && (
                <p
                  className={
                    "rounded-lg p-3 font-medium " +
                    (difference < 0
                      ? "bg-destructive/10 text-destructive"
                      : "bg-muted")
                  }
                >
                  {comparison}
                </p>
              )}
            </>
          ) : (
            <p className={hint}>{m.empty}</p>
          )}
        </div>
        <p className={hint}>{m.note}</p>
        {copy && (
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}
