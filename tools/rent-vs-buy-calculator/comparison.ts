import { amortizeLoan, MAX_AMOUNT } from "@workspace/loan-amortization"
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const example = {
  rent: "1800",
  stay: "10",
  price: "300000",
  down: "60000",
  rate: "6",
  term: "30",
  other: "500",
  buyFee: "3",
  sellFee: "6",
  rentGrowth: "3",
  otherGrowth: "2",
  growth: "3",
  return: "5",
}
export type InputValues = typeof example
export type Field = keyof InputValues
const D = Decimal.clone({ precision: 42 })
const zero = new D(0)
type Issue =
  | "invalid"
  | "yearsError"
  | "rateError"
  | "growthError"
  | "amountError"
  | "positive"
  | "downError"

export function calculate(input: InputValues, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(k: Field) {
    const raw = input[k]
      .trim()
      .replaceAll("−", "-")
      .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    if (!raw) return zero
    const parsed =
      raw.length > 32 || /[Ee]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[k] = "invalid"
      return zero
    }
    const n = new D(parsed.value)
    if (k === "term" || k === "stay") {
      if (!n.isInteger() || n.lt(1) || n.gt(50)) errors[k] = "yearsError"
    } else if (k === "rent" || k === "price" || k === "other" || k === "down") {
      if (n.lt(0) || n.gt(MAX_AMOUNT) || n.dp() > 2) errors[k] = "amountError"
      else if (k === "price" && n.isZero()) errors[k] = "positive"
    } else if (k === "rate" || k === "buyFee" || k === "sellFee") {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[k] = "rateError"
    } else if (n.lte(-100) || n.gt(100) || n.dp() > 4) errors[k] = "growthError"
    return n.isZero() ? zero : n
  }
  const price = read("price"),
    down = read("down")
  if (price.gt(0) && !errors.price && !errors.down && down.gt(price))
    errors.down = "downError"
  const loan = price.minus(down)
  const cash = price.gt(0) && loan.isZero() && !errors.price && !errors.down
  const rate = cash ? zero : read("rate"),
    term = cash ? zero : read("term")
  const stay = read("stay").toNumber()
  let rent = read("rent"),
    other = read("other")
  const buyFee = read("buyFee").div(100),
    sellFee = read("sellFee").div(100)
  const rentFactor = read("rentGrowth").div(100).plus(1)
  const otherFactor = read("otherGrowth").div(100).plus(1)
  const homeFactor = read("growth").div(100).plus(1)
  const annual = read("return").div(100).plus(1)
  if (
    Object.keys(errors).length ||
    !input.rent.trim() ||
    !stay ||
    !price.gt(0) ||
    (!cash && (!input.rate.trim() || term.isZero()))
  )
    return { errors, cash }

  const payments = cash
    ? []
    : amortizeLoan({
        amount: loan.toNumber(),
        annualRate: rate.toNumber(),
        months: term.toNumber() * 12,
        method: "fixedPayment",
      }).payments
  const payment = payments[0]?.payment ?? zero
  const owner = other.plus(payment)
  const firstRent = rent
  const renterStart = down.plus(price.times(buyFee).toDP(2))
  const monthly = annual.pow(new D(1).div(12))
  let renter = renterStart,
    buyer = zero,
    home = price
  const years = []
  for (let year = 1; year <= stay; year++) {
    // Apply the exact annual factor to existing assets. Repeated twelfth
    // roots can tip a half-cent balance below its rounding threshold.
    let renterDeposits = zero,
      buyerDeposits = zero
    for (let i = (year - 1) * 12; i < year * 12; i++) {
      // Both households have the same monthly budget. Invest only the surplus.
      const gap = other.plus(payments[i]?.payment ?? 0).minus(rent)
      renterDeposits = renterDeposits.times(monthly).plus(D.max(0, gap))
      buyerDeposits = buyerDeposits.times(monthly).minus(D.min(0, gap))
    }
    renter = renter.times(annual).plus(renterDeposits)
    buyer = buyer.times(annual).plus(buyerDeposits)
    home = home.times(homeFactor)
    const sale = home.toDP(2)
    const selling = sale.times(sellFee).toDP(2)
    const balance = payments[year * 12 - 1]?.balance ?? zero
    const net = sale.minus(selling).minus(balance)
    const ownerSavings = buyer.toDP(2)
    const buying = net.plus(ownerSavings),
      renting = renter.toDP(2)
    years.push({
      year,
      sale,
      selling,
      balance,
      net,
      ownerSavings,
      buying,
      renting,
      difference: buying.minus(renting),
    })
    rent = rent.times(rentFactor).toDP(2)
    other = other.times(otherFactor).toDP(2)
  }
  return {
    errors,
    cash,
    result: {
      payment,
      owner,
      rent: firstRent,
      renterStart,
      years,
      final: years.at(-1)!,
      first: years.find((row) => row.difference.gt(0))?.year,
    },
  }
}
