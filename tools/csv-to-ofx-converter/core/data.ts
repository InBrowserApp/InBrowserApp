export type Cell = string | number | undefined
export type Sheet = { name: string; rows: Cell[][]; date1904?: boolean }
export type Source = { name: string; sheets: Sheet[] }
export type ReadSource = (file: File) => Promise<Sheet[]>
export type DateOrder = "day" | "month"
export type Decimal = "auto" | "dot" | "comma"

export type Mapping = {
  date: number
  description: number
  layout: "signed" | "split"
  amount: number
  out: number
  in: number
}

const columns = {
  date: /^(date|date de (transaction|valeur|l operation)|date operation|booking date|posting date|posted date|transaction date|value date|trade date|datum|buchungstag|buchungsdatum|fecha|fecha valor|data|data de lancamento|data operacao|日期|交易日期|入账日期|入帳日期|取引日|日付|거래일|거래일자|дата)$/,
  description:
    /^(description|payee|memo|details|transaction description|narrative|particulars|merchant|libelle|description de l operation|verwendungszweck|buchungstext|concepto|descripcion|descricao|historico|descrizione|摘要|交易摘要|交易说明|交易說明|备注|備註|摘要欄|取引内容|적요|내용|описание)$/,
  amount:
    /^(amount|transaction amount|signed amount|montant|betrag|importe|valor|importo|金额|金額|交易金额|交易金額|금액|сумма)$/,
  out: /^(money out|outflow|paid out|debit( amount)?|withdrawals?( amount)?|payments?|ausgaben?|soll|debito|cargos?|支出(金额|金額)?|出金(金額)?|借方(金额|金額)?|출금|расход)$/,
  in: /^(money in|inflow|paid in|credit( amount)?|deposits?( amount)?|einnahmen?|haben|credito|abonos?|收入(金额|金額)?|入金(金額)?|贷方(金额)?|貸方(金額)?|입금|приход)$/,
}

function text(cell: Cell) {
  return String(cell ?? "").trim()
}

function mappingFor(headers: string[]): Mapping {
  const keys = headers.map((header) =>
    header
      .normalize("NFKD")
      .toLowerCase()
      .replace(/\p{M}/gu, "")
      .normalize("NFC")
      .replace(/[\p{P}\p{S}]+/gu, " ")
      .trim()
  )
  const date = keys.findIndex((key) => columns.date.test(key))
  const description = keys.findIndex((key) => columns.description.test(key))
  const amount = keys.findIndex((key) => columns.amount.test(key))
  const out = keys.findIndex((key) => columns.out.test(key))
  const income = keys.findIndex((key) => columns.in.test(key))
  return {
    date,
    description,
    layout: amount < 0 && (out >= 0 || income >= 0) ? "split" : "signed",
    amount,
    out,
    in: income,
  }
}

export function findHeader(rows: Cell[][]) {
  const first = rows.findIndex((row) => row?.some((cell) => text(cell)))
  if (first < 0) return 0
  let dateHeader = -1
  const detected = rows.findIndex((row, index) => {
    if (!row || index < first || index >= first + 20) return false
    const { date, amount, in: income, out } = mappingFor(row.map(text))
    if (date < 0) return false
    if (dateHeader < 0 && row.length > 1) dateHeader = index
    return amount >= 0 || out >= 0 || income >= 0
  })
  return detected >= 0 ? detected : dateHeader >= 0 ? dateHeader : first
}

export function tableFor(rows: Cell[][], header: number) {
  const headers = Array.from(rows[header] ?? [], text)
  const entries = rows.slice(header + 1)
  return { headers, entries, mapping: mappingFor(headers) }
}

export const sampleRows = [
  ["Date", "Description", "Amount"],
  ["2026-04-01", "Opening deposit", 1500],
  ["2026-04-02", "Office supplies", -48.25],
  ["2026-04-05", "Client payment", 420],
  ["2026-04-07", "Internet bill", -65],
  ["2026-04-09", "Bank fee", -3.5],
]
