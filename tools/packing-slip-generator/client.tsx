import { useEffect, useId, useState, useRef } from "react"
import { createPortal } from "react-dom"
import { readCell } from "@workspace/localized-number/cells"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus, Printer, Trash2 } from "@workspace/ui/icons"
import "./print.css"

export type Messages = typeof import("./messages/en.json")
const visible = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u
const display = (s: string) => (visible.test(s) ? s.trim() : "—")
const empty = { order: "", parcel: "", from: "", to: "", notes: "" }
type Props = { messages: Messages; lang: string }

export default function PackingSlip({ messages: m, lang }: Props) {
  const uid = useId()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const focusOrder = () => document.getElementById(uid + "order")?.focus()
  const next = useRef(1)
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false })
  const blank = { id: 0, item: "", sku: "", quantity: fmt.format(1) }
  const [draft, setDraft] = useState(empty)
  const [rows, setRows] = useState([blank])
  const pristine =
    !Object.values(draft).some(Boolean) &&
    rows.length === 1 &&
    !rows[0]!.item &&
    !rows[0]!.sku &&
    rows[0]!.quantity === blank.quantity
  const lines = rows.map((row) => {
    const raw = readCell(row.quantity, lang)
    const count = raw && /^\d+$/.test(raw) ? BigInt(raw) : 0n
    return { row, count, valid: visible.test(row.item) && count > 0n }
  })
  const complete = lines.every((line) => line.valid)
  const { order, from, to } = draft
  const ready =
    complete && [order, from, to].every((value) => visible.test(value))
  const showSku = rows.some((r) => visible.test(r.sku))
  const columns = showSku
    ? (["item", "sku", "quantity"] as const)
    : (["item", "quantity"] as const)
  function field(k: keyof typeof draft) {
    const Control = k === "order" || k === "parcel" ? Input : Textarea
    const optional = k === "parcel" || k === "notes"
    const address = k === "from" || k === "to"
    return (
      <div key={k} className="grid content-start gap-2">
        <Label htmlFor={uid + k}>
          {m[k]}
          {optional && (
            <span className="text-muted-foreground">({m.optional})</span>
          )}
        </Label>
        <Control
          spellCheck={false}
          id={uid + k}
          dir="auto"
          required={!optional}
          placeholder={address ? m.address : undefined}
          value={draft[k]}
          onChange={(e) => setDraft({ ...draft, [k]: e.target.value })}
        />
      </div>
    )
  }
  const units = lines.reduce((sum, line) => sum + line.count, 0n)
  const paper = (
    <div className="slip-paper grid gap-5 rounded-xl border bg-card p-4 text-sm [overflow-wrap:anywhere] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
        <p className="font-heading text-xl font-semibold">{m.title}</p>
        <div>
          {(["order", "parcel"] as const).map(
            (k) =>
              visible.test(draft[k]) && (
                <p key={k}>
                  {m[k]} <bdi className="font-semibold">{draft[k]}</bdi>
                </p>
              )
          )}
        </div>
      </div>
      <div className="slip-addresses grid gap-5 sm:grid-cols-2 print:grid-cols-2">
        {(["from", "to"] as const).map((k) => (
          <div key={k} className="min-w-0">
            <p className="text-muted-foreground">{m[k]}</p>
            <p dir="auto" className="whitespace-pre-wrap">
              {display(draft[k])}
            </p>
          </div>
        ))}
      </div>
      <table className="w-full table-fixed text-start [&_td]:py-2 [&_td]:align-top [&_th]:pb-2 [&_th]:text-start [&_tr]:border-b">
        <thead>
          <tr>
            {columns.map((k) => (
              <th scope="col" key={k} className="pe-2 last:pe-0 last:text-end">
                {m[k]}
              </th>
            ))}
          </tr>
        </thead>
        {lines.map(({ row: r, count, valid }, i) => (
          <tbody key={r.id}>
            <tr>
              {columns.map((k) => (
                <td key={k} className="pe-2 last:pe-0 last:text-end">
                  <bdi>
                    {k === "quantity"
                      ? valid
                        ? fmt.format(count)
                        : "—"
                      : display(r[k])}
                  </bdi>
                </td>
              ))}
            </tr>
            {i === rows.length - 1 && (
              <tr>
                <td colSpan={columns.length} className="text-end font-semibold">
                  {m.total} {complete ? fmt.format(units) : "—"}
                </td>
              </tr>
            )}
          </tbody>
        ))}
      </table>
      {visible.test(draft.notes) && (
        <div>
          <p className="font-medium">{m.notes}</p>
          <p className="whitespace-pre-wrap" dir="auto">
            {draft.notes.trim()}
          </p>
        </div>
      )}
    </div>
  )
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="grid min-w-0 gap-4">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            disabled={!pristine}
            onClick={() => {
              setDraft({
                order: "A-1042",
                parcel: m.sampleParcel,
                from: "Paper Studio\n12 Oak Street\nPortland, OR 97205",
                to: "Alex Lee\n48 Pine Street\nSeattle, WA 98101",
                notes: m.sampleNote,
              })
              const id = next.current++
              setRows([
                {
                  id: 0,
                  item: m.sampleItem,
                  sku: "NB-01",
                  quantity: fmt.format(2),
                },
                { ...blank, id, item: m.sampleOther, sku: "PN-02" },
              ])
              focusOrder()
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            disabled={pristine}
            onClick={() => {
              setDraft(empty)
              setRows([blank])
              focusOrder()
            }}
          >
            {m.clear}
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {field("order")}
          {field("parcel")}
          {field("from")}
          {field("to")}
        </div>
        <h2 className="font-heading text-lg font-semibold">{m.items}</h2>
        {lines.map(({ row, count }, i) => (
          <fieldset
            key={row.id}
            aria-labelledby={uid + row.id + "item-label"}
            className="grid min-w-0 grid-cols-2 gap-3 rounded-lg border p-3"
          >
            {(["item", "sku", "quantity"] as const).map((k) => {
              const id = uid + row.id + k
              const invalid = k === "quantity" && !count
              return (
                <div
                  key={k}
                  className={
                    k === "item"
                      ? "col-span-2 grid gap-2"
                      : "grid content-start gap-2"
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <Label id={id + "-label"} htmlFor={id}>
                      {m[k]}{" "}
                      {k === "item"
                        ? fmt.format(i + 1)
                        : k === "sku"
                          ? "(" + m.optional + ")"
                          : ""}
                    </Label>
                    {k === "item" && rows.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={m.remove + " " + fmt.format(i + 1)}
                        onClick={() => {
                          setRows(rows.filter((r) => r !== row))
                          const neighbor = rows[i + 1] ?? rows[i - 1]!
                          document
                            .getElementById(uid + neighbor.id + "item")
                            ?.focus()
                        }}
                      >
                        <Trash2 />
                      </Button>
                    )}
                  </div>
                  <Input
                    spellCheck={false}
                    id={id}
                    dir="auto"
                    inputMode={k === "quantity" ? "numeric" : "text"}
                    value={row[k]}
                    required={k !== "sku"}
                    aria-invalid={invalid}
                    aria-describedby={invalid ? id + "error" : undefined}
                    onChange={(e) =>
                      setRows(
                        rows.map((r) =>
                          r === row ? { ...r, [k]: e.target.value } : r
                        )
                      )
                    }
                  />
                  {invalid && (
                    <p
                      role="alert"
                      className="text-sm text-destructive"
                      id={id + "error"}
                    >
                      {m.invalid}
                    </p>
                  )}
                </div>
              )
            })}
          </fieldset>
        ))}
        <Button
          variant="outline"
          onClick={() => {
            const id = next.current++
            setRows([...rows, { ...blank, id }])
            requestAnimationFrame(() =>
              document.getElementById(uid + id + "item")?.focus()
            )
          }}
        >
          <Plus />
          {m.add}
        </Button>
        {field("notes")}
      </div>
      <section className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-semibold">{m.preview}</h2>
          <Button
            className="h-auto min-h-11 whitespace-normal"
            disabled={!ready}
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
        </div>
        {!ready && <p className="text-sm text-muted-foreground">{m.hint}</p>}
        {paper}
      </section>
      {mounted &&
        createPortal(
          <div className="slip-print">{ready ? paper : m.hint}</div>,
          document.body
        )}
    </div>
  )
}
