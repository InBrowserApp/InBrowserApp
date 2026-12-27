/// <reference types="astro/client" />

import { resolveLocale } from "@workspace/tool-sdk"
import type { Messages } from "./document-preview"

const translations = import.meta.glob<{ default: Messages }>(
  "./messages/*.json"
)

export async function documentMessages(lang: string) {
  const load = resolveLocale(translations, lang)!
  return (await load()).default
}
