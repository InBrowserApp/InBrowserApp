import { resolveLocale } from "@workspace/tool-sdk"
import type English from "./messages/en.json"

export type DrawingViewerMessages = typeof English & {
  open: string
  drop: string
  invalid: string
  binary?: string
  drawing: string
}

const locales = import.meta.glob<{ default: typeof English }>(
  "./messages/*.json"
)

export async function getDrawingViewerMessages(lang: string) {
  const load = resolveLocale(locales, lang)!
  return (await load()).default
}
