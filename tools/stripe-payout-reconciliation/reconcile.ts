import { writeCsv } from "@workspace/record-csv"

import { dayIndex, formatAmount } from "./amount-date"
import type { Credit, Payout } from "./inputs"

export type Status =
  | "matched"
  | "suggested"
  | "amountMismatch"
  | "currencyMismatch"
  | "ambiguous"
  | "missingBank"
  | "unmatchedBank"

export type ResultRow = { status: Status; payout?: Payout; credit?: Credit }

function append<T>(index: Map<string, T[]>, key: string, value: T) {
  const matches = index.get(key)
  if (matches) matches.push(value)
  else index.set(key, [value])
}

function bankReferenceKeys(reference: string) {
  const full = reference.toLowerCase()
  const words = full.match(/[a-z0-9_-]{6,}/g) ?? []
  return new Set([full, ...words].filter(Boolean))
}

function amountKey(currency: string, amount: bigint, day: number) {
  return `${currency}/${amount}/${day}`
}

export function reconcile(payouts: Payout[], credits: Credit[]) {
  const byReference = new Map<string, Credit[]>()
  const byAmount = new Map<string, Credit[]>()
  for (const credit of credits) {
    for (const key of bankReferenceKeys(credit.reference))
      append(byReference, key, credit)
    // A different explicit Stripe payout ID rules out an amount-only suggestion.
    if (!/\bpo_[a-z0-9]+\b/i.test(credit.reference)) {
      append(
        byAmount,
        amountKey(credit.currency, credit.amount, dayIndex(credit.date)),
        credit
      )
    }
  }

  const outcomes = new Map<Payout, ResultRow>()
  const taken = new Set<Credit>()
  const referenceCandidates = new Set<Credit>()
  function assign(
    getCandidates: (payout: Payout) => Credit[],
    classify: (payout: Payout, credit: Credit) => Status
  ) {
    const candidates = new Map<Payout, Credit[]>()
    const demand = new Map<Credit, number>()
    for (const payout of payouts) {
      if (outcomes.has(payout)) continue
      const options = getCandidates(payout)
      if (!options.length) continue
      candidates.set(payout, options)
      for (const credit of options)
        demand.set(credit, (demand.get(credit) ?? 0) + 1)
    }
    for (const [payout, options] of candidates) {
      const credit = options[0]!
      if (options.length !== 1 || demand.get(credit)! > 1) {
        outcomes.set(payout, { payout, status: "ambiguous" })
        continue
      }
      outcomes.set(payout, { payout, credit, status: classify(payout, credit) })
      taken.add(credit)
    }
  }

  assign(
    (payout) => {
      const matches = new Set<Credit>()
      for (const reference of payout.references) {
        for (const credit of byReference.get(reference) ?? []) {
          matches.add(credit)
          referenceCandidates.add(credit)
        }
      }
      return [...matches]
    },
    (payout, credit) =>
      payout.currency !== credit.currency
        ? "currencyMismatch"
        : payout.net === credit.amount
          ? "matched"
          : "amountMismatch"
  )

  assign(
    (payout) => {
      const date = dayIndex(payout.date)
      const matches: Credit[] = []
      for (let offset = -3; offset <= 3; offset++) {
        const key = amountKey(payout.currency, payout.net, date + offset)
        for (const credit of byAmount.get(key) ?? []) {
          if (!referenceCandidates.has(credit)) matches.push(credit)
        }
      }
      return matches
    },
    () => "suggested"
  )

  return [
    ...payouts.map(
      (payout): ResultRow =>
        outcomes.get(payout) ?? { payout, status: "missingBank" }
    ),
    ...credits
      .filter((credit) => !taken.has(credit))
      .map((credit): ResultRow => ({ credit, status: "unmatchedBank" })),
  ]
}

export function difference(row: ResultRow): bigint | undefined {
  if (row.payout && row.credit && row.payout.currency === row.credit.currency) {
    return row.credit.amount - row.payout.net
  }
  return undefined
}

export function exportDifferences(rows: ResultRow[]) {
  return writeCsv(
    [
      "status",
      "payout_id",
      "stripe_date",
      "stripe_currency",
      "stripe_net",
      "fees",
      "refunds",
      "bank_row",
      "bank_date",
      "bank_currency",
      "bank_credit",
      "bank_reference",
      "difference",
    ],
    rows
      .filter(({ status }) => status !== "matched")
      .map((row) => {
        const { status, payout, credit } = row
        const delta = difference(row)
        return [
          status,
          payout?.id ?? "",
          payout?.date ?? "",
          payout?.currency ?? "",
          payout ? formatAmount(payout.net) : "",
          payout ? formatAmount(payout.fees) : "",
          payout ? formatAmount(payout.refunds) : "",
          credit?.row ?? "",
          credit?.date ?? "",
          credit?.currency ?? "",
          credit ? formatAmount(credit.amount) : "",
          credit?.reference ?? "",
          delta === undefined ? "" : formatAmount(delta),
        ]
      }),
    /^(?:[=+@\t\r\n]|-(?!\d+(?:\.\d+)?$))/
  )
}
