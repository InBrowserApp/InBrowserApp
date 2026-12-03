import { readCsvRows } from "@workspace/record-csv"

const fullNames = new Set(
  "full name|guest name|guest|name|nom complet|姓名|宾客姓名|賓客姓名|氏名|名前|성명|nombre completo|nombre del invitado|gastname|vollständiger name|nome completo|полное имя|фио|الاسم الكامل|पूरा नाम|ad soyad|naam|volledige naam|fullständigt namn|imię i nazwisko|họ tên|họ và tên|ชื่อเต็ม|ชื่อ นามสกุล|nama|nama lengkap|שם|שם מלא|nama penuh|navn|fullt navn".split(
    "|"
  )
)
const firstNames = new Set(
  "first name|given name|名|이름|nombre|prénom|vorname|nome|имя|الاسم الأول|पहला नाम|ad|voornaam|förnamn|imię|tên|ชื่อ|nama depan|שם פרטי|nama pertama|fornavn".split(
    "|"
  )
)
const lastNames = new Set(
  "last name|surname|family name|姓|성|apellido|apellidos|nom de famille|nachname|cognome|sobrenome|фамилия|اسم العائلة|उपनाम|अंतिम नाम|soyad|soyadı|achternaam|efternamn|nazwisko|họ|นามสกุล|nama belakang|שם משפחה|nama keluarga|etternavn".split(
    "|"
  )
)

function nameColumns(header: string[]) {
  const labels = header.map((cell) =>
    cell
      .trim()
      .toLowerCase()
      .replace(/[\s_–-]+/g, " ")
  )
  const full = labels.findIndex((label) => fullNames.has(label))
  if (full >= 0) return [full]

  const first = labels.findIndex((label) => firstNames.has(label))
  const last = labels.findIndex((label) => lastNames.has(label))
  return [first, last].filter((index) => index >= 0).sort((a, b) => a - b)
}

export function parseGuestList(text: string, fromCsv = false): string[] {
  const clean = text.trim()
  const rows =
    fromCsv || clean.includes("\t")
      ? readCsvRows(clean)
      : clean.split(/\r\n?|\n/u).map((line) => [line])
  const columns = fromCsv || rows.length > 1 ? nameColumns(rows[0] ?? []) : []
  const records = columns.length ? rows.slice(1) : rows
  const fields = columns.length ? columns : [0]

  return records
    .map((row) =>
      fields
        .map((index) => row[index]?.trim())
        .filter(Boolean)
        .join(" ")
    )
    .filter(Boolean)
}
