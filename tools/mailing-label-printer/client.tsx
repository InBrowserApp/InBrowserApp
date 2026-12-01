import { useEffect, useId, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"

import { parseNumber } from "@workspace/localized-number"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Upload } from "@workspace/ui/icons"

import {
  addressesFromCsv,
  capacity,
  makeSheets,
  parseAddresses,
} from "./core/labels"
import type { Layout } from "./core/labels"
import { SheetPreview } from "./preview"
import type { Messages } from "./preview"
import { LabelSheet } from "./sheet"
import "./print.css"

export type { Messages } from "./preview"

const layouts = ["a4", "letter"] as const
const sizes = [8, 10, 12]

function MailingLabelPrinter({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const number = new Intl.NumberFormat(lang, { useGrouping: false })
  const [text, setText] = useState("")
  const [layout, setLayout] = useState<Layout>("a4")
  const [start, setStart] = useState(() => number.format(1))
  const [size, setSize] = useState(10)
  const [requestedPage, setRequestedPage] = useState(0)
  const [csvError, setCsvError] = useState(false)
  const [mounted, setMounted] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const printRoot = useRef<HTMLDivElement>(null)
  const importRevision = useRef(0)

  const max = capacity(layout)
  const input = parseNumber(start, lang)
  const first =
    input.kind === "valid" &&
    Number.isInteger(input.value) &&
    input.value >= 1 &&
    input.value <= max
      ? input.value
      : null
  const addresses = useMemo(() => parseAddresses(text), [text])
  const sheets = useMemo(
    () => makeSheets(addresses, layout, first ?? 1),
    [addresses, layout, first]
  )
  const [fit, setFit] = useState<{
    sheets: typeof sheets
    size: number
    overflow: number[]
  } | null>(null)
  const page = Math.min(requestedPage, Math.max(0, sheets.length - 1))
  const fitCurrent = fit?.sheets === sheets && fit.size === size
  const overflow = fitCurrent ? fit.overflow : []
  const canPrint =
    first !== null && fitCurrent && overflow.length === 0 && sheets.length > 0

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const root = printRoot.current
    if (!mounted || !root) return

    function measure(root: HTMLDivElement) {
      const overflow = [
        ...root.querySelectorAll<HTMLElement>("[data-address-index]"),
      ]
        .filter(
          (text) =>
            text.scrollHeight > text.clientHeight ||
            text.scrollWidth > text.clientWidth
        )
        .map((text) => Number(text.dataset.addressIndex))
      setFit({ sheets, size, overflow })
    }

    measure(root)
    let current = true
    void document.fonts?.ready.then(() => {
      if (current) measure(root)
    })
    return () => {
      current = false
    }
  }, [mounted, sheets, size])

  function changeAddresses(value: string) {
    setText(value)
    setRequestedPage(0)
    setCsvError(false)
  }

  async function importCsv(file: File) {
    const revision = ++importRevision.current
    try {
      const content = new TextDecoder("utf-8", { fatal: true }).decode(
        await file.arrayBuffer()
      )
      const next = addressesFromCsv(content)
      if (next.length === 0) throw new Error("No addresses")
      if (revision === importRevision.current)
        changeAddresses(next.join("\n\n"))
    } catch {
      if (revision === importRevision.current) setCsvError(true)
    }
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <Label htmlFor={id + "-addresses"}>{messages.addresses}</Label>
          <p
            className="text-sm text-muted-foreground"
            id={id + "-address-hint"}
          >
            {messages.addressHint}
          </p>
          <Textarea
            id={id + "-addresses"}
            dir="auto"
            rows={8}
            aria-describedby={id + "-address-hint"}
            value={text}
            onChange={(event) => {
              importRevision.current++
              changeAddresses(event.currentTarget.value)
            }}
          />
          <div className="grid gap-2">
            <input
              type="file"
              accept=".csv,text/csv"
              hidden
              ref={fileInput}
              onChange={(event) => {
                const file = event.currentTarget.files?.[0]
                event.currentTarget.value = ""
                if (file) void importCsv(file)
              }}
            />
            <Button
              type="button"
              className="h-11 justify-self-start"
              variant="outline"
              onClick={() => fileInput.current?.click()}
            >
              <Upload data-icon="inline-start" />
              {messages.importCsv}
            </Button>
            <p
              role={csvError ? "alert" : undefined}
              className={
                csvError
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {csvError ? messages.csvError : messages.csvHint}
            </p>
          </div>
        </div>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">
            {messages.layout}
          </legend>
          <div className="flex flex-wrap gap-2">
            {layouts.map((option) => (
              <label
                key={option}
                className="flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input px-2.5 py-2 text-sm leading-snug has-checked:border-foreground/40 has-checked:bg-muted/60"
              >
                <input
                  type="radio"
                  name={id + "-layout"}
                  className="size-4 shrink-0 accent-foreground"
                  checked={layout === option}
                  onChange={() => {
                    setLayout(option)
                    setStart(number.format(1))
                    setRequestedPage(0)
                  }}
                />
                {messages[option]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          <div className="row-span-2 grid min-w-0 grid-rows-subgrid">
            <Label className="leading-snug" htmlFor={id + "-start"}>
              {messages.start}
            </Label>
            <div className="grid content-start gap-2">
              <Input
                id={id + "-start"}
                dir="ltr"
                inputMode="numeric"
                className="h-11"
                value={start}
                aria-invalid={first === null}
                aria-describedby={
                  first === null ? id + "-start-error" : undefined
                }
                onChange={(event) => {
                  setStart(event.currentTarget.value)
                  setRequestedPage(0)
                }}
              />
              {first === null && (
                <p
                  id={id + "-start-error"}
                  className="text-sm text-destructive"
                >
                  {messages.startError.replace("{max}", number.format(max))}
                </p>
              )}
            </div>
          </div>
          <div className="row-span-2 grid min-w-0 grid-rows-subgrid">
            <Label className="leading-snug" htmlFor={id + "-size"}>
              {messages.textSize}
            </Label>
            <select
              id={id + "-size"}
              className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
              value={size}
              onChange={(event) => setSize(Number(event.currentTarget.value))}
            >
              {sizes.map((pt) => (
                <option key={pt} value={pt}>
                  {`\u2066${number.format(pt)} pt\u2069`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <SheetPreview
        messages={messages}
        number={number}
        addressCount={addresses.length}
        sheetCount={sheets.length}
        page={page}
        layout={layout}
        labels={sheets[page] ?? []}
        size={size}
        overflow={overflow}
        canPrint={canPrint}
        onPageChange={setRequestedPage}
      />
      {mounted &&
        sheets.length > 0 &&
        createPortal(
          <div
            className="mailing-print"
            data-layout={layout}
            data-ready={canPrint}
            ref={printRoot}
          >
            {sheets.map((labels, index) => (
              <LabelSheet
                key={index}
                layout={layout}
                labels={labels}
                number={number}
                size={size}
                printing
              />
            ))}
          </div>,
          document.body
        )}
    </div>
  )
}

export default MailingLabelPrinter
