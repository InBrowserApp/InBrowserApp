import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, example, type Field } from "./core/spokes"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "min-h-11 h-auto max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const sides = ["left", "right"] as const

export default function SpokeLengthCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(() => example(lang))
  const { errors, max, result } = calculate(input, lang)
  const length = (n: number) =>
    n.toLocaleString(lang, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }) + " mm"
  const quantity = result?.quantity.toLocaleString(lang)
  const lengths =
    result && sides.map((side) => ({ side, value: length(result[side]) }))
  const copy = lengths
    ? [
        ...lengths.map(({ side, value }) => m[side] + "\t" + value),
        m.quantity + "\t" + quantity,
      ].join("\n")
    : ""
  function field(key: Field, label: string, integer = false) {
    const error = errors[key]
    const name = id + key
    return (
      <div
        className={
          "row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5" +
          (key === "erd" ? " col-span-2 sm:col-span-1" : "")
        }
      >
        <label className="self-end text-sm font-medium" htmlFor={name}>
          {label}
          {!integer && " (mm)"}
          {key === "count" && (
            <>
              {" "}
              <bdi dir="ltr" className="whitespace-nowrap">
                (8, 12, …, 64)
              </bdi>
            </>
          )}
        </label>
        <div className="grid min-w-0 content-start gap-1.5">
          <Input
            id={name}
            dir="ltr"
            inputMode={integer ? "numeric" : "decimal"}
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            aria-invalid={!!error}
            aria-describedby={error ? name + "error" : undefined}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          />
          {error && (
            <p
              id={name + "error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m[error].replace("{max}", max.toLocaleString(lang))}
            </p>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid items-start gap-5 [overflow-wrap:anywhere] lg:grid-cols-[3fr_2fr]">
      <section className={panel + " bg-card"}>
        <div className={bar}>
          <h2 className="font-semibold">{m.wheel}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => setInput(example(lang))}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.scope}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {field("erd", m.erd)}
          {field("count", m.count, true)}
          {field("hole", m.hole)}
        </div>
        <div className="grid grid-cols-2 gap-3 border-t pt-4">
          {sides.map((side) => (
            <div
              key={side}
              role="group"
              aria-labelledby={id + side}
              className="row-span-7 grid min-w-0 grid-rows-subgrid gap-3"
            >
              <h3 className="font-semibold" id={id + side}>
                {m[side]}
              </h3>
              {field(`${side}Pcd`, m.pcd)}
              {field(`${side}Distance`, m.distance)}
              {field(`${side}Cross`, m.cross, true)}
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
      <section className={panel + " bg-muted/30"}>
        <div className={bar}>
          <h2 className="font-semibold">{m.length}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status">
          {lengths ? (
            <dl className="grid gap-4 tabular-nums">
              {lengths.map(({ side, value }) => (
                <div key={side} className={bar}>
                  <dt>{m[side]}</dt>
                  <dd className="text-2xl font-semibold">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
              <div className={bar + " border-t pt-4"}>
                <dt>{m.quantity}</dt>
                <dd className="font-semibold">{quantity}</dd>
              </div>
            </dl>
          ) : (
            <p>{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
    </div>
  )
}
