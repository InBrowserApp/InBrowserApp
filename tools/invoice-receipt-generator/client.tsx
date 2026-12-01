import { useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"

import type { Decimal } from "decimal.js"

import { parseISODateInput } from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Plus, Printer } from "@workspace/ui/icons"

import { parseAmount, readLine, totalLines, zero } from "./core/amounts"
import type { ItemDraft } from "./core/amounts"
import {
  DocumentDetailsEditor,
  initialDetails,
} from "./document-details-editor"
import { DocumentPaper } from "./document-preview"
import type {
  DocumentMode,
  DocumentPreview,
  Messages,
} from "./document-preview"
import { ItemEditor } from "./item-editor"
import "./print.css"

export type { Messages } from "./document-preview"

const modes = ["invoice", "receipt"] as const
function formatExact(format: Intl.NumberFormat, value: Decimal) {
  const localize = format.format as (amount: string | number) => string
  return Number.isFinite(value.toNumber())
    ? localize(value.toString())
    : value.toString()
}

function InvoiceReceiptGenerator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const countFormat = new Intl.NumberFormat(lang, { useGrouping: false })
  const dateFormat = new Intl.DateTimeFormat(lang, {
    dateStyle: "medium",
    timeZone: "UTC",
  })
  const [mode, setMode] = useState<DocumentMode>("invoice")
  const [draft, setDraft] = useState({
    ...initialDetails,
    taxRate: "",
    notes: "",
  })
  function updateDraft(key: keyof typeof draft, value: string) {
    setDraft((previous) => ({ ...previous, [key]: value }))
  }

  const blankItem = (id: number): ItemDraft => ({
    id,
    description: "",
    quantity: countFormat.format(1),
    unitPrice: "",
  })
  const [items, setItems] = useState(() => [blankItem(1)])
  const [mounted, setMounted] = useState(false)
  const [addedId, setAddedId] = useState<number | null>(null)
  const nextId = useRef(2)
  const newDescription = useRef<HTMLInputElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (addedId !== null) newDescription.current?.focus()
  }, [addedId])

  const invoice = mode === "invoice"
  const dateKey = invoice ? "issueDate" : "paymentDate"
  const date = parseISODateInput(draft[dateKey])
  const dueDate = parseISODateInput(draft.dueDate)
  const currency = draft.currency.trim().toUpperCase()
  const validCurrency = /^[A-Z]{3}$/.test(currency)
  const taxRate = draft.taxRate.trim() ? parseAmount(draft.taxRate, lang) : zero
  const validTax = taxRate?.gte(0)
  const prepared = items.map((item) => ({ item, ...readLine(item, lang) }))
  const incomplete = prepared.some((entry) => entry.started && !entry.line)
  const lines = prepared.flatMap(({ line }) => (line ? [line] : []))
  const places = validCurrency
    ? (new Intl.NumberFormat(lang, {
        style: "currency",
        currency,
      }).resolvedOptions().maximumFractionDigits ?? 2)
    : null
  const money =
    places === null
      ? null
      : new Intl.NumberFormat(lang, {
          minimumFractionDigits: places,
          maximumFractionDigits: places,
        })
  const unitMoney =
    places === null
      ? null
      : new Intl.NumberFormat(lang, {
          minimumFractionDigits: places,
          maximumFractionDigits: 8,
        })
  const quantityFormat = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 8,
  })
  const totals =
    places !== null && taxRate && validTax
      ? totalLines(lines, taxRate, places)
      : null
  const ready = Boolean(
    totals &&
    date &&
    draft.number.trim() &&
    draft.seller.trim() &&
    (!invoice || draft.customer.trim()) &&
    lines.length &&
    !incomplete
  )
  const preview: DocumentPreview = {
    mode,
    number: draft.number.trim(),
    currency: validCurrency ? currency : "",
    date: date ? dateFormat.format(date) : "",
    detail: invoice
      ? dueDate
        ? dateFormat.format(dueDate)
        : ""
      : draft.paymentMethod.trim(),
    seller: draft.seller.trim(),
    customer: draft.customer.trim(),
    notes: draft.notes.trim(),
    lines:
      totals && unitMoney && money
        ? totals.lines.map((line) => ({
            id: line.id,
            description: line.description,
            quantity: formatExact(quantityFormat, line.quantity),
            unitPrice: formatExact(unitMoney, line.unitPrice),
            amount: formatExact(money, line.amount),
          }))
        : [],
    amounts:
      totals && money && lines.length > 0
        ? {
            subtotal: formatExact(money, totals.subtotal),
            tax: formatExact(money, totals.tax),
            total: formatExact(money, totals.total),
          }
        : null,
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.documentType}
          </legend>
          <div className="flex flex-wrap gap-2">
            {modes.map((option) => (
              <label
                key={option}
                className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input px-2.5 py-2 text-sm leading-snug has-checked:border-foreground/40 has-checked:bg-muted/60"
              >
                <input
                  type="radio"
                  name={id + "-mode"}
                  checked={mode === option}
                  className="size-4 shrink-0 accent-foreground"
                  onChange={() => setMode(option)}
                />
                {messages[option]}
              </label>
            ))}
          </div>
        </fieldset>

        <DocumentDetailsEditor
          draft={draft}
          invoice={invoice}
          validCurrency={validCurrency}
          messages={messages}
          onChange={updateDraft}
        />

        <div className="grid gap-3">
          <h2 className="font-heading text-lg font-semibold">
            {messages.lineItems}
          </h2>
          {prepared.map(({ item, invalidQuantity, invalidPrice }, index) => (
            <ItemEditor
              key={item.id}
              item={item}
              number={countFormat.format(index + 1)}
              messages={messages}
              invalidQuantity={invalidQuantity}
              invalidPrice={invalidPrice}
              descriptionRef={item.id === addedId ? newDescription : undefined}
              onChange={(value) =>
                setItems((previous) =>
                  previous.map((entry) =>
                    entry.id === item.id ? { ...entry, ...value } : entry
                  )
                )
              }
              onRemove={
                items.length > 1
                  ? () => {
                      setItems((previous) =>
                        previous.filter((entry) => entry.id !== item.id)
                      )
                      addButton.current?.focus()
                    }
                  : undefined
              }
            />
          ))}
          <Button
            type="button"
            variant="outline"
            ref={addButton}
            className="h-11 justify-self-start"
            onClick={() => {
              const item = blankItem(nextId.current++)
              setItems((previous) => [...previous, item])
              setAddedId(item.id)
            }}
          >
            <Plus data-icon="inline-start" />
            {messages.addItem}
          </Button>
        </div>

        <div className="grid gap-2">
          <Label htmlFor={id + "-tax"}>{messages.taxRate}</Label>
          <Input
            id={id + "-tax"}
            dir="ltr"
            inputMode="decimal"
            placeholder={countFormat.format(0)}
            value={draft.taxRate}
            onChange={(event) =>
              updateDraft("taxRate", event.currentTarget.value)
            }
            aria-invalid={validTax ? undefined : true}
            aria-describedby={validTax ? undefined : id + "-tax-error"}
          />
          {!validTax && (
            <p id={id + "-tax-error"} className="text-sm text-destructive">
              {messages.taxError}
            </p>
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "-notes"}>{messages.notes}</Label>
          <Textarea
            id={id + "-notes"}
            rows={3}
            dir="auto"
            value={draft.notes}
            onChange={(event) =>
              updateDraft("notes", event.currentTarget.value)
            }
          />
        </div>
      </section>

      <section className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-semibold">
            {messages.preview}
          </h2>
          <Button
            type="button"
            className="h-11"
            disabled={!mounted || !ready}
            onClick={() => window.print()}
          >
            <Printer data-icon="inline-start" />
            {messages.print}
          </Button>
        </div>
        {!ready && (
          <p className="text-sm text-muted-foreground">
            {incomplete ? messages.incompleteItems : messages.readyHint}
          </p>
        )}
        <DocumentPaper preview={preview} messages={messages} />
      </section>
      {mounted &&
        ready &&
        createPortal(
          <div className="invoice-print">
            <DocumentPaper preview={preview} messages={messages} />
          </div>,
          document.body
        )}
    </div>
  )
}

export default InvoiceReceiptGenerator
