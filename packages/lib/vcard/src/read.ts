import { contactName, type Contact } from "./index"

type Field = { value: string; charset?: string }

const contentLine = /^(?:[\w-]+\.)?([\w-]+)((?:;(?:"[^"]*"|[^:"])*)?):(.*)$/
const quotedPrintable =
  /;ENCODING=(?:"QUOTED-PRINTABLE"|QUOTED-PRINTABLE)(?:;|$)/i
const charset = /;CHARSET=(?:"([^"]+)"|([^;]+))/i

function decode(value: string, encoding?: string): string {
  if (encoding) {
    const decoder = new TextDecoder(encoding)
    value = value.replace(/(?:=[\da-f]{2})+/gi, (encoded) => {
      const bytes = encoded.slice(1).split("=")
      return decoder.decode(
        Uint8Array.from(bytes, (byte) => parseInt(byte, 16))
      )
    })
  }
  return value.replace(/\\([\\;,nN])/g, (_, character: string) =>
    character.toLowerCase() === "n" ? "\n" : character
  )
}

function structured(field: Field): string[] {
  const parts = [""]
  for (const token of field.value.match(/\\.|[^;\\]+|[;\\]/gs) ?? []) {
    if (token === ";") parts.push("")
    else parts[parts.length - 1] += token
  }
  return parts.map((part) => decode(part, field.charset))
}

function* unfold(source: string) {
  let current: string | undefined
  let softWrap = false
  for (const match of source
    .replace(/^\uFEFF/, "")
    .matchAll(/([^\r\n]*)(?:\r\n?|\n|$)/g)) {
    const line = match[1]!
    if (current !== undefined && (softWrap || /^[ \t]/.test(line))) {
      current =
        (softWrap ? current.slice(0, -1) : current) + line.replace(/^[ \t]/, "")
    } else {
      if (current !== undefined) yield current
      current = line
    }
    softWrap =
      current.endsWith("=") &&
      (softWrap || quotedPrintable.test(contentLine.exec(current)?.[2] ?? ""))
  }
  if (current !== undefined) yield current
}

function contactFields(fields: Map<string, Field>) {
  const get = (name: string) => fields.get(name) ?? { value: "" }
  const text = (name: string) => {
    const field = get(name)
    return decode(field.value, field.charset)
  }
  const [lastName = "", firstName = ""] = structured(get("N"))
  return { get, text, name: { firstName, lastName, fullName: text("FN") } }
}

function readContact(fields: Map<string, Field>): Contact {
  const { get, text, name } = contactFields(fields)
  const contact = {
    ...name,
    email: text("EMAIL"),
    phone: text("TEL").replace(/^tel:/i, ""),
    company: structured(get("ORG")).filter(Boolean).join(" / "),
    jobTitle: text("TITLE"),
    website: text("URL"),
    address: structured(get("ADR")).filter(Boolean).join(", "),
    notes: text("NOTE"),
  }
  if (!Object.values(contact).some((value) => value.trim())) {
    throw new Error("The vCard contains no contact fields")
  }
  return contact
}

function* readCards(source: string) {
  let found = false
  let fields: Map<string, Field> | undefined
  for (const line of unfold(source)) {
    const boundary = line.trim().toUpperCase()
    if (boundary === "BEGIN:VCARD") {
      if (fields) throw new Error("Unexpected nested vCard")
      fields = new Map()
    } else if (boundary === "END:VCARD") {
      if (!fields) throw new Error("Expected a vCard beginning")
      found = true
      yield fields
      fields = undefined
    } else if (fields) {
      const match = contentLine.exec(line)
      if (!match) continue
      const [, name, parameters, value] = match
      const field = name!.toUpperCase()
      if (fields.has(field)) continue
      if (quotedPrintable.test(parameters!)) {
        const encoding = charset.exec(parameters!)
        fields.set(field, {
          value: value!,
          charset: encoding?.[1] ?? encoding?.[2] ?? "utf-8",
        })
      } else {
        fields.set(field, { value: value! })
      }
    }
  }
  if (!found || fields) throw new Error("Expected a complete vCard")
}

export function readVcards(source: string): Contact[] {
  return Array.from(readCards(source), readContact)
}

export function* readBirthdays(source: string) {
  for (const fields of readCards(source)) {
    for (const key of ["FN", "N", "BDAY"]) {
      if ((fields.get(key)?.value.length ?? 0) > 16384)
        throw new Error("Invalid birthday field")
    }
    const { name, text } = contactFields(fields)
    yield { name: contactName(name), birthday: text("BDAY") }
  }
}
