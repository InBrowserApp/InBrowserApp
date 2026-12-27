/// <reference types="astro/client" />

import { resolveLocale } from "@workspace/tool-sdk"
import type { Messages } from "./document-preview"

export function documentMessages(lang: string) {
  return resolveLocale<Messages>(
    import.meta.glob("./messages/*.json", { eager: true, import: "default" }),
    lang
  )!
}
