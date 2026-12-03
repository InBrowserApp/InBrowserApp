import { clamp, type Cover, type Rect } from "./regions"

type Word = {
  text: string
  bbox: { x0: number; y0: number; x1: number; y1: number }
}

const email =
  /[a-z0-9.!#$%&'*+/=?^_`{|}~-]+\s*@\s*[a-z0-9-]+(?:\s*\.\s*[a-z0-9-]+)*\s*\.\s*[a-z]{2,}/gi
const phone =
  /(?<![\p{L}\d-])(?:\+\s*)?(?:\(\d{2,5}\)|\d)(?:[ .()\u00a0-]*\d){6,14}(?![\p{L}\d-])/gu
const order =
  /(?:\b(?:order\s*(?:id|number|no\.?)?|bestellnummer|auftragsnummer|ordernummer|nummer van (?:de )?bestelling|numer zamówienia|nummer på bestillingen|ordrenummer|ordre(?:nummer|nr\.?)|(?:numéro|n[º°o])\s*(?:de\s*)?(?:commande|pedido)|(?:pedido|commande)\s*(?:id|n[º°o])?)|номер\s+заказа|sipariş\s+(?:numarası|no)|mã\s+đơn\s+hàng|nomor\s+pesanan|nombor\s+pesanan|หมายเลขคำสั่งซื้อ|מספר\s+הזמנה|رقم\s+الطلب|ऑर्डर\s+(?:नंबर|संख्या)|订\s*单\s*(?:编\s*号|号)|訂\s*單\s*(?:編\s*號|號)|注\s*文\s*(?:番\s*号|I\s*D)|주\s*문\s*(?:번\s*호|I\s*D))[\s:：#№-]*([a-z0-9]+(?:\s*[-_/]\s*[a-z0-9]+)*)/giu

type Match = {
  kind: "email" | "phone" | "order"
  start: number
  end: number
}

function matches(text: string): Match[] {
  const orders = [...text.matchAll(order)]
    .filter((match) => /\d/.test(match[1]!))
    .map((match): Match => ({
      kind: "order",
      start: match.index + match[0].length - match[1]!.length,
      end: match.index + match[0].length,
    }))
  const emails = [...text.matchAll(email)].map((match): Match => ({
    kind: "email",
    start: match.index,
    end: match.index + match[0].length,
  }))
  const reserved = [...orders, ...emails]
  const phones = [...text.matchAll(phone)]
    .filter((match) => {
      const value = match[0]
      const digits = value.replace(/\D/g, "")
      return (
        digits.length >= 7 &&
        digits.length <= 15 &&
        !/^\d{4}[-.]\d{1,2}[-.]\d{1,2}$/.test(value) &&
        !reserved.some(
          (item) =>
            item.start < match.index + value.length && item.end > match.index
        )
      )
    })
    .map((match): Match => ({
      kind: "phone",
      start: match.index,
      end: match.index + match[0].length,
    }))
  return [...reserved, ...phones].sort((a, b) => a.start - b.start)
}

export function detectCovers(
  lines: readonly (readonly Word[])[],
  width: number,
  height: number
): Cover[] {
  return lines.flatMap((words) => {
    let text = ""
    const offsets = words.map(({ text: value, bbox }) => {
      const start = text.length
      text += value.normalize("NFKC") + " "
      return { start, end: text.length - 1, bbox }
    })
    return matches(text).flatMap(({ kind, start, end }) => {
      const hit = offsets.filter((word) => word.start < end && word.end > start)
      if (hit.length === 0) return []
      const rect: Rect = {
        left: clamp((Math.min(...hit.map((word) => word.bbox.x0)) - 2) / width),
        top: clamp((Math.min(...hit.map((word) => word.bbox.y0)) - 2) / height),
        right: clamp(
          (Math.max(...hit.map((word) => word.bbox.x1)) + 2) / width
        ),
        bottom: clamp(
          (Math.max(...hit.map((word) => word.bbox.y1)) + 2) / height
        ),
      }
      return [{ kind, rect }]
    })
  })
}
