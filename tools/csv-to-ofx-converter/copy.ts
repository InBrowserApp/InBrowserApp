import { resolveLocale } from "@workspace/tool-sdk"
import type English from "./messages/en.json"

export type Messages = typeof English
export type Variant = "csv" | "excel"

const catalogs = import.meta.glob<{ default: Messages }>("./messages/*.json")

export async function messagesFor(lang: string): Promise<Messages> {
  const load = resolveLocale(catalogs, lang)!
  const { default: messages } = await load()
  return messages
}
