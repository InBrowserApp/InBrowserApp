import { useId, useRef, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  calculate,
  dimensions,
  sample,
  blank,
  imperial,
  type Board,
  type Field,
} from "./core/board"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const button = "h-auto min-h-10 max-w-full whitespace-normal"

export default function BoardFootCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const next = useRef(sample.length + 1)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [boards, setBoards] = useState(sample)
  const [units, setUnits] = useState(imperial)
  const [price, setPrice] = useState("")
  const { rows, priceError, result } = calculate(boards, units, price, lang)
  const empty =
    boards.length === 1 &&
    !price &&
    dimensions.every((k) => !boards[0]![k]) &&
    boards[0]!.count === "1"
  function update(list: Board[], index: number) {
    setBoards(list)
    requestAnimationFrame(() =>
      document.getElementById(id + list[index]!.id + "thickness")?.focus()
    )
  }
  const ltr = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const summary = result
    ? [
        ...boards.map((b, i) => {
          const sizes = dimensions.map((k) => b[k] + " " + units[k])
          return ltr(
            [...sizes, b.count].join(" × ") + " = " + rows[i]!.bf + " BF"
          )
        }),
        m.total + ": " + ltr(result.bf + " BF"),
        ltr(result.ft + " ft³ · " + result.metric + " m³"),
      ]
    : []
  if (result?.cost)
    summary.push(m.cost + ": " + ltr(result.cost + " (" + price + " / BF)"))
  const copy = summary.join("\n")
  function field(b: Board, i: number, key: Field) {
    const error = rows[i]!.errors[key]
    const name = id + b.id + key
    return (
      <div key={key} className="grid min-w-0 gap-1">
        <label htmlFor={name} className="self-end text-sm font-medium">
          {m[key]}{" "}
          {key !== "count" && (
            <bdi className="text-muted-foreground">({units[key]})</bdi>
          )}
        </label>
        <Input
          id={name}
          dir="ltr"
          className="h-11 min-w-0 md:text-base"
          inputMode={key === "count" ? "numeric" : "text"}
          autoComplete="off"
          value={b[key]}
          aria-invalid={!!error}
          aria-describedby={error ? name + "err" : undefined}
          onChange={(e) =>
            setBoards(
              boards.map((row) =>
                row === b
                  ? {
                      ...b,
                      [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    }
                  : row
              )
            )
          }
        />
        {error && (
          <p
            id={name + "err"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1.65fr_1fr]">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.units}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              setPrice("")
              if (empty) setUnits(imperial)
              update(empty ? sample : [{ ...blank, id: 1 }], 0)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {dimensions.map((k) => (
            <label
              key={k}
              className="grid min-w-0 content-end gap-1 text-sm font-medium"
            >
              {m[k]}
              <select
                className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
                dir="ltr"
                value={units[k]}
                onChange={(e) => setUnits({ ...units, [k]: e.target.value })}
              >
                {(k === "length"
                  ? ["ft", "in", "m", "cm", "mm"]
                  : ["in", "mm", "cm"]
                ).map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {boards.map((b, i) => (
          <fieldset
            key={b.id}
            className="grid min-w-0 gap-2 border-t pt-2"
            aria-labelledby={id + b.id + "title"}
          >
            <div className={bar}>
              <h3 className="text-sm font-medium" id={id + b.id + "title"}>
                {m.board} {(i + 1).toLocaleString(lang)}
              </h3>
              <div className="flex items-center gap-2">
                <bdi dir="ltr" className="font-semibold tabular-nums">
                  {rows[i]!.bf ?? "—"} BF
                </bdi>
                {boards.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-10"
                    aria-label={m.remove + " " + (i + 1).toLocaleString(lang)}
                    onClick={() =>
                      update(
                        boards.filter((row) => row !== b),
                        Math.min(i, boards.length - 2)
                      )
                    }
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
              {dimensions.map((k) => field(b, i, k))}
              {field(b, i, "count")}
            </div>
          </fieldset>
        ))}
        <Button
          variant="outline"
          className={button + " justify-self-start"}
          onClick={() =>
            update([...boards, { ...blank, id: next.current++ }], boards.length)
          }
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      <section className={panel}>
        <h2 className="font-medium">{m.total}</h2>
        <div aria-live="polite">
          {result ? (
            <>
              <strong className="text-3xl tabular-nums">
                <bdi dir="ltr">{result.bf} BF</bdi>
              </strong>
              <h3 className="mt-5 text-sm text-muted-foreground">{m.volume}</h3>
              <dl className="divide-y">
                {[
                  ["ft³", result.ft],
                  ["m³", result.metric],
                ].map(([unit, value]) => (
                  <div className={bar + " py-2"} key={unit}>
                    <dt>
                      <bdi>{unit}</bdi>
                    </dt>
                    <dd className="font-semibold tabular-nums">
                      <bdi dir="ltr">{value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor={id + "price"}>
            {m.price}
          </label>
          <Input
            disabled={!ready}
            dir="ltr"
            className="h-11 md:text-base"
            id={id + "price"}
            inputMode="decimal"
            value={price}
            aria-invalid={priceError}
            aria-describedby={priceError ? id + "err" : undefined}
            onChange={(e) =>
              setPrice(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
            }
          />
          {priceError && (
            <p
              className="text-sm text-destructive"
              role="alert"
              id={id + "err"}
            >
              {m.positive}
            </p>
          )}
        </div>
        {result?.cost && (
          <div className={bar + " rounded-lg bg-muted p-3"} role="status">
            {m.cost}
            <b className="text-xl tabular-nums">
              <bdi dir="ltr">{result.cost}</bdi>
            </b>
          </div>
        )}
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready || !result || priceError}
          className={button + " justify-self-start"}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
