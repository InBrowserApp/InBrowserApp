export type Party = {
  name: string
  address: string[]
  vatId: string
}

export type Line = {
  depth: number
  id: string
  name: string
  description: string
  quantity: string
  unit: string
  priceQuantity: string
  priceUnit: string
  unitPrice: string
  taxRate: string
  amount: string
}

type Tax = {
  category: string
  rate: string
  basis: string
  amount: string
}

export type Invoice = {
  syntax: "UBL" | "CII"
  creditNote: boolean
  number: string
  issueDate: string
  dueDate: string
  buyerReference: string
  paymentReference?: string
  currency: string
  seller: Party
  buyer: Party
  lines: Line[]
  taxes: Tax[]
  totals: {
    netTotal: string
    vatAmount: string
    grossTotal: string
    paidAmount: string
    roundingAmount: string
    amountDue: string
  }
  paymentTerms: string[]
  notes: string[]
}

export function isCreditType(code: string) {
  return ["81", "83", "261", "381", "396"].includes(code)
}
