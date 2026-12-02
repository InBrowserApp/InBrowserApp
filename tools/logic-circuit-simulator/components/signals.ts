import type { Signal } from "../core/circuit"

const signalColor = {
  high: "text-emerald-700 dark:text-emerald-400",
  low: "text-muted-foreground",
  unknown: "text-muted-foreground/70",
}

function signalTone(signal: Signal) {
  if (signal === 1) return signalColor.high
  return signal === 0 ? signalColor.low : signalColor.unknown
}

function signalText(signal: Signal) {
  return signal ?? "–"
}

function interpolate(
  message: string,
  replacements: Record<string, string | number>
) {
  return message.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(replacements[key])
  )
}

export { interpolate, signalText, signalTone }
