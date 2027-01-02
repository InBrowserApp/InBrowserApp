import { vcardStart, vcardEnd, agentField } from "./records"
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
  let encoded: boolean | undefined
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
      encoded = undefined
    }
    // Avoid inspecting the accumulated PHOTO on each continuation line.
    if (line.endsWith("=")) {
      encoded ??= quotedPrintable.test(contentLine.exec(current)?.[2] ?? "")
      softWrap = encoded
    } else softWrap = false
  }
  if (current !== undefined) yield current
}

function contactFields(fields: Map<string, Field>) {
  const get = (name: string) => fields.get(name) ?? { value: "" }
  const text = (name: string) => {
    const field = get(name)
    return decode(field.value, field.charset)
  }
  function structuredName() {
    const [lastName = "", firstName = ""] = structured(get("N"))
    return { firstName, lastName }
  }
  return { get, text, structuredName }
}

function readContact(fields: Map<string, Field>): Contact {
  const { get, text, structuredName } = contactFields(fields)
  const contact = {
    ...structuredName(),
    fullName: text("FN"),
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

function* readCards(
  source: string,
  channel?: (key: "TEL" | "EMAIL", field: Field) => void
) {
  let found = false
  let nested = 0
  let fields: Map<string, Field> | undefined
  for (const line of unfold(source)) {
    const boundary = line.trim()
    // A prevalidated record can contain an embedded AGENT card. Its
    // contact channels belong to the agent, not the enclosing person.
    if (
      channel &&
      fields &&
      (vcardStart.test(boundary) || agentField.exec(line)?.[1])
    ) {
      nested++
      continue
    }
    if (nested) {
      if (vcardEnd.test(boundary)) nested--
      continue
    }
    if (vcardStart.test(boundary)) {
      if (fields) throw new Error("Unexpected nested vCard")
      fields = new Map()
    } else if (vcardEnd.test(boundary)) {
      if (!fields) throw new Error("Expected a vCard beginning")
      found = true
      yield fields
      fields = undefined
    } else if (fields) {
      const match = contentLine.exec(line)
      if (!match) continue
      const [, name, parameters, value] = match
      const field = name!.toUpperCase()
      const repeated = field === "TEL" || field === "EMAIL"
      if (fields.has(field) && !(channel && repeated)) continue
      const entry: Field = { value: value! }
      if (quotedPrintable.test(parameters!)) {
        const encoding = charset.exec(parameters!)
        entry.charset = encoding?.[1] ?? encoding?.[2] ?? "utf-8"
      }
      if (repeated) channel?.(field, entry)
      if (!fields.has(field)) fields.set(field, entry)
    }
  }
  if (!found || fields) throw new Error("Expected a complete vCard")
}

export function readVcards(source: string): Contact[] {
  return Array.from(readCards(source), readContact)
}

function readBirthday(fields: Map<string, Field>) {
  const { get, text, structuredName } = contactFields(fields)
  // Bound decoding and structured-name splitting without rejecting other cards.
  function usable(key: string) {
    const length = get(key).value.length
    return length > 0 && length <= 16384
  }
  if (!usable("BDAY")) return undefined
  try {
    const birthday = text("BDAY")
    let name = usable("FN") ? text("FN") : ""
    const visible = /[^\s\p{Cc}\p{Cf}]/u
    if (!visible.test(name) && usable("N")) name = contactName(structuredName())
    if (visible.test(name))
      return { name: name.replace(/[\s\p{Cc}]+/gu, " ").trim(), birthday }
  } catch (error) {
    // An unsupported quoted-printable charset affects only this contact.
    if (!(error instanceof RangeError)) throw error
  }
  return undefined
}

export function* readBirthdays(source: string) {
  for (const fields of readCards(source)) yield readBirthday(fields)
}

// Read one bounded record, including secondary phone numbers and addresses.
export function readContactDetails(source: string) {
  const emails = new Set<string>(),
    phones = new Set<string>()
  const [fields] = Array.from(
    readCards(source, (key, field) => {
      if (field.value.length > 16384) return
      const value = decode(field.value, field.charset)
        .trim()
        .replace(key === "TEL" ? /^tel:/i : /^mailto:/i, "")
        .trim()
      if (value) (key === "TEL" ? phones : emails).add(value)
    })
  )
  if (!fields) throw new Error("Expected a vCard")
  for (const key of ["N", "FN", "ORG"]) {
    if ((fields.get(key)?.value.length ?? 0) > 16384) fields.delete(key)
  }
  const { get, text, structuredName } = contactFields(fields)
  return {
    name: text("FN").trim() || contactName(structuredName()),
    company: structured(get("ORG")).filter(Boolean).join(" / "),
    emails: [...emails],
    phones: [...phones],
  }
}
