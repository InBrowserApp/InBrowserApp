import { useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { FileText, Landmark, ArrowLeftRight, Upload } from "@workspace/ui/icons"

import { BankColumns } from "./bank-columns"
import {
  InputError,
  detectBankMapping,
  readCredits,
  readPayouts,
  readTable,
  readyToReadBank,
} from "./inputs"
import type { BankMapping, Payout, Source, Table } from "./inputs"
import type { Messages } from "./messages"
import { reconcile } from "./reconcile"
import type { ResultRow } from "./reconcile"
import { Report } from "./report"
import { bankSample, stripeSample } from "./sample"

type Statement = { table: Table; filename: string; mapping: BankMapping }

function onlyCurrency(payouts: Payout[]) {
  const currencies = new Set(payouts.map((payout) => payout.currency))
  return currencies.size === 1 ? payouts[0]!.currency : ""
}

function errorMessage(error: InputError, lang: string, messages: Messages) {
  const params: Record<string, string | number> = {
    file: messages[error.source],
    ...error.params,
  }
  const format = new Intl.NumberFormat(lang)
  const template = messages[error.code]
  const prefix = template.includes("{file}")
    ? ""
    : messages[error.source] + " · "
  return (
    prefix +
    template.replace(/\{(\w+)\}/g, (token, key: string) => {
      const value = params[key]
      return typeof value === "number" ? format.format(value) : (value ?? token)
    })
  )
}

function FilePicker({
  source,
  filename,
  reading,
  messages,
  onOpen,
}: {
  source: Source
  filename: string
  reading: Source | null
  messages: Messages
  onOpen: (source: Source, file: File) => void
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  return (
    <section
      aria-labelledby={id}
      className="grid min-w-0 content-start gap-2 rounded-lg border bg-muted/25 p-3"
    >
      <h2 id={id} className="flex items-center gap-2 text-sm font-medium">
        {source === "stripeCsv" ? (
          <FileText className="size-4 shrink-0" aria-hidden="true" />
        ) : (
          <Landmark className="size-4 shrink-0" aria-hidden="true" />
        )}
        {messages[source]}
      </h2>
      <input
        hidden
        type="file"
        accept=".csv,.tsv,text/csv,text/plain"
        ref={input}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ""
          if (file) onOpen(source, file)
        }}
      />
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={reading !== null}
          onClick={() => input.current?.click()}
        >
          <Upload data-icon="inline-start" />
          {reading === source ? messages.reading : messages.openCsv}
        </Button>
        {filename && (
          <bdi className="min-w-0 text-xs [overflow-wrap:anywhere] text-muted-foreground">
            {filename}
          </bdi>
        )}
      </div>
    </section>
  )
}

export default function StripePayoutReconciliation({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const [stripe, setStripe] = useState<{
    payouts: Payout[]
    filename: string
  } | null>(null)
  const [statement, setStatement] = useState<Statement | null>(null)
  const [reading, setReading] = useState<Source | null>(null)
  const [result, setResult] = useState<ResultRow[] | null>(null)
  const [ran, setRan] = useState(false)
  const [error, setError] = useState<InputError | null>(null)

  async function openFile(source: Source, file: File) {
    setReading(source)
    setError(null)
    setResult(null)
    try {
      const content = new TextDecoder("utf-8", { fatal: true }).decode(
        await file.arrayBuffer()
      )
      const table = readTable(content, source)
      if (source === "stripeCsv") {
        const payouts = readPayouts(table)
        setStripe({ payouts, filename: file.name })
        setStatement((previous) =>
          previous && !previous.mapping.statementCurrency
            ? {
                ...previous,
                mapping: {
                  ...previous.mapping,
                  statementCurrency: onlyCurrency(payouts),
                },
              }
            : previous
        )
      } else {
        setStatement({
          table,
          filename: file.name,
          mapping: detectBankMapping(
            table,
            onlyCurrency(stripe?.payouts ?? [])
          ),
        })
      }
    } catch (cause) {
      setError(
        cause instanceof InputError
          ? cause
          : new InputError(source, "fileError")
      )
    } finally {
      setReading(null)
    }
  }

  function run(payouts: Payout[], table: Table, mapping: BankMapping) {
    setError(null)
    setResult(null)
    setRan(true)
    try {
      setResult(reconcile(payouts, readCredits(table, mapping)))
    } catch (cause) {
      setError(
        cause instanceof InputError
          ? cause
          : new InputError("bankCsv", "fileError")
      )
    }
  }

  function loadSample() {
    const payouts = readPayouts(readTable(stripeSample, "stripeCsv"))
    const table = readTable(bankSample, "bankCsv")
    const mapping = detectBankMapping(table, "USD")
    setStripe({ payouts, filename: "stripe-payouts.csv" })
    setStatement({ table, filename: "bank-statement.csv", mapping })
    run(payouts, table, mapping)
  }

  return (
    <div className="grid min-w-0 gap-4">
      <form
        className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 rounded-xl border bg-card p-4 sm:p-5"
        onSubmit={(event) => {
          event.preventDefault()
          if (stripe && statement)
            run(stripe.payouts, statement.table, statement.mapping)
        }}
      >
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <FilePicker
            source="stripeCsv"
            filename={stripe?.filename ?? ""}
            reading={reading}
            messages={messages}
            onOpen={(source, file) => void openFile(source, file)}
          />
          <FilePicker
            source="bankCsv"
            filename={statement?.filename ?? ""}
            reading={reading}
            messages={messages}
            onOpen={(source, file) => void openFile(source, file)}
          />
        </div>
        {statement && (
          <BankColumns
            columns={statement.table.headers}
            mapping={statement.mapping}
            messages={messages}
            onChange={(mapping) => {
              setStatement({ ...statement, mapping })
              setError(null)
              setResult(null)
            }}
          />
        )}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="submit"
            disabled={
              reading !== null ||
              !stripe ||
              !statement ||
              !readyToReadBank(statement.mapping)
            }
          >
            <ArrowLeftRight data-icon="inline-start" />
            {messages.reconcile}
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={reading !== null}
            onClick={loadSample}
          >
            {messages.trySample}
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage(error, lang, messages)}
          </p>
        )}
      </form>
      <Report rows={result} ran={ran} lang={lang} messages={messages} />
    </div>
  )
}
