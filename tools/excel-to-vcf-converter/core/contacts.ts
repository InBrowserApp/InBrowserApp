import { contactName, type Contact } from "@workspace/vcard"
import type { Messages } from "../types"

export type Row = Record<string, string>
export type Sheet = {
  name: string
  columns: string[]
  rows: Row[]
  missing: boolean
}
const aliases = {
  fullName: [
    "full name",
    "name",
    "display name",
    "formatted name",
    "contact name",
  ],
  phone: [
    "phone",
    "telephone",
    "tel",
    "mobile",
    "mobile phone",
    "phone number",
    "mobile number",
    "phone 1 value",
    "手机",
    "手机号",
    "手机号码",
    "電話番号",
  ],
  email: ["email", "email address", "email 1 value", "邮箱", "電郵"],
  firstName: ["first name", "given name", "first"],
  lastName: ["last name", "family name", "surname", "last"],
  company: ["company", "organization", "organization name"],
  jobTitle: ["job title", "title", "position"],
  address: ["address", "street address"],
  notes: ["notes", "note"],
}
type Field = keyof typeof aliases
export const fields = Object.keys(aliases) as Field[]
export type Mapping = Partial<Record<Field, string>>
const normalize = (text: string) =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[-_.\s]/g, "")

export function suggest(sheet: Sheet, m: Messages) {
  const result: Mapping = {}
  for (const column of sheet.columns) {
    const heading = normalize(sheet.rows[0]![column] ?? "")
    const field =
      fields.find((key) => normalize(m[key]) === heading) ??
      fields.find((key) =>
        aliases[key].some((alias) => normalize(alias) === heading)
      )
    if (field && !result[field]) result[field] = column
  }
  return result
}

export function convert(rows: Row[], mapping: Mapping, header: boolean) {
  const contacts: Contact[] = []
  let skipped = 0
  let scientific = false
  for (let i = header ? 1 : 0; i < rows.length; i++) {
    const row = rows[i]!
    const contact: Contact = {}
    for (const key of fields) {
      const column = mapping[key]
      if (column && row[column]) contact[key] = row[column]
    }
    const name =
      contactName(contact) || contact.company || contact.phone || contact.email
    if (!name) {
      skipped++
      continue
    }
    if (contact.phone && /^[+-]?\d+(?:[.,]\d+)?e[+-]?\d+$/i.test(contact.phone))
      scientific = true
    contact.fullName = name
    contacts.push(contact)
  }
  return { contacts, skipped, scientific }
}
