import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  fields,
  format,
  limit,
  paste,
  units,
  type Row,
  type Unit,
} from "./core/volume"
import type english from "./messages/en.json"

export type Messages = typeof english
const example: Row[] = [
  { length: "50", width: "40", height: "30", quantity: "10", unit: "cm" },
  { length: "1200", width: "800", height: "1000", quantity: "2", unit: "mm" },
]
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const header = "flex flex-wrap items-center justify-between gap-2"
const panel = "grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5"

export default function CbmCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [rows, setRows] = useState<Row[]>([blank])
  const [error, setError] = useState<{
    index: number
    message: "limit" | "pasteError"
  }>()
  const { groups, total } = calculate(rows, lang)
  const empty =
    rows.length === 1 && fields.every((k) => rows[0]![k] === blank[k])
  const cubic = total ? format(total.volume, lang) + " m³" : "—"
  const feet = total ? format(total.feet, lang) + " ft³" : "—"
  const copy = total
    ? [
        m.count + ": " + total.count,
        m.total + ": " + cubic + " · " + feet,
        ...rows.map(
          (r, i) =>
            r.quantity.trim() +
            " × (" +
            [r.length, r.width, r.height].map((v) => v.trim()).join(" × ") +
            " " +
            r.unit +
            ") · " +
            format(groups[i]!.volume!, lang) +
            " m³"
        ),
      ].join("\n")
    : ""

  function update(next: Row[], focus?: number) {
    setRows(next)
    setError(undefined)
    if (focus !== undefined)
      requestAnimationFrame(() =>
        document.getElementById(id + focus + "length")?.focus()
      )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <fieldset disabled={!ready} className={panel}>
        <div className={header}>
          <h2 className="font-medium">{m.packages}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => update(empty ? example : [blank], 0)}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {m.hint}
        </p>
        <div className="divide-y border-y">
          {rows.map((r, i) => {
            const group = groups[i]!
            const key = id + i
            const n = String(i + 1)
            const change = (patch: Partial<Row>) =>
              update(rows.map((row, j) => (j === i ? { ...r, ...patch } : row)))
            return (
              <fieldset
                key={i}
                className="grid min-w-0 grid-cols-2 items-end gap-3 py-4 lg:grid-cols-[5rem_repeat(4,minmax(0,1fr))_1.25fr_2.75rem]"
              >
                <legend className="sr-only">{m.row.replace("{n}", n)}</legend>
                <div className="grid min-w-0 gap-2 max-lg:flex max-lg:flex-wrap max-lg:items-center">
                  <Label htmlFor={key + "unit"}>{m.unit}</Label>
                  <select
                    id={key + "unit"}
                    className="h-11 min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"
                    dir="ltr"
                    value={r.unit}
                    onChange={(e) => change({ unit: e.target.value as Unit })}
                  >
                    {units.map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </div>
                {fields.map((k) => {
                  const invalid = group.errors.includes(k)
                  return (
                    <div
                      key={k}
                      className="grid min-w-0 gap-2 max-lg:data-[field=length]:col-start-1"
                      data-field={k}
                    >
                      <Label htmlFor={key + k}>{m[k]}</Label>
                      <Input
                        id={key + k}
                        dir="ltr"
                        className="h-11 min-w-0 tabular-nums md:text-base"
                        inputMode={k === "quantity" ? "numeric" : "decimal"}
                        value={r[k]}
                        aria-invalid={invalid}
                        aria-describedby={
                          invalid
                            ? key + "error"
                            : k === "length"
                              ? id + "hint"
                              : undefined
                        }
                        onChange={(e) =>
                          change({
                            [k]: e.target.value.replace(
                              /\p{Bidi_Control}/gu,
                              ""
                            ),
                          })
                        }
                        onPaste={(e) => {
                          const text = e.clipboardData.getData("text/plain")
                          if (
                            !text.includes("\t") &&
                            !/[\r\n]/.test(text.trim())
                          )
                            return
                          e.preventDefault()
                          const result =
                            k === "length"
                              ? paste(
                                  text,
                                  r.unit,
                                  limit - rows.length + 1,
                                  lang
                                )
                              : "pasteError"
                          if (typeof result === "string")
                            setError({ index: i, message: result })
                          else
                            update([
                              ...rows.slice(0, i),
                              ...result,
                              ...rows.slice(i + 1),
                            ])
                        }}
                      />
                    </div>
                  )
                })}
                <div className="grid min-w-0 gap-2 max-lg:col-span-full max-lg:flex max-lg:flex-wrap max-lg:items-center">
                  <span className="text-sm font-medium">{m.volume}</span>
                  <span className="flex items-center font-medium tabular-nums lg:min-h-11">
                    <bdi dir="ltr">
                      {group.volume ? format(group.volume, lang) + " m³" : "—"}
                    </bdi>
                  </span>
                </div>
                {rows.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-11 justify-self-end max-lg:col-start-2 max-lg:row-start-1"
                    aria-label={m.remove.replace("{n}", n)}
                    onClick={() =>
                      update(
                        rows.filter((_, j) => i !== j),
                        Math.min(i, rows.length - 2)
                      )
                    }
                  >
                    <Trash2 />
                  </Button>
                )}
                {error?.index === i && (
                  <p
                    role="alert"
                    className="col-span-full text-sm text-destructive"
                  >
                    {m[error.message]}
                  </p>
                )}
                {group.errors.length > 0 && (
                  <p
                    role="alert"
                    id={key + "error"}
                    className="col-span-full text-sm text-destructive"
                  >
                    {m.invalid}
                  </p>
                )}
              </fieldset>
            )
          })}
        </div>
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          disabled={rows.length === limit}
          onClick={() =>
            update(
              [...rows, { ...blank, unit: rows.at(-1)!.unit }],
              rows.length
            )
          }
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className={header}>
          <h2 className="font-medium">{m.total}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={action}
          />
        </div>
        <output
          aria-label={m.total}
          className="flex flex-wrap items-baseline gap-x-5 gap-y-2 tabular-nums"
        >
          <bdi className="text-2xl font-semibold sm:text-3xl" dir="ltr">
            {cubic}
          </bdi>
          {total && (
            <>
              <bdi dir="ltr">{feet}</bdi>
              <span>
                {m.count} · {total.count}
              </span>
            </>
          )}
        </output>
        {!empty && !total && (
          <p className="text-sm text-muted-foreground">{m.incomplete}</p>
        )}
      </section>
    </div>
  )
}
