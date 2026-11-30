import { animationMakerMessages } from "./animation-maker-messages"
import en from "./animation-to-gif-messages/en.json"

type CatalogGlob = (
  pattern: string,
  options: { eager: true; import: "default" }
) => Record<string, typeof en>

const catalogs = (import.meta.glob as unknown as CatalogGlob)(
  "./animation-to-gif-messages/*.json",
  { eager: true, import: "default" }
)

export function animationConversionMessages(
  language: string,
  target: "apng" | "avif" | "gif" | "webp" = "gif"
) {
  const names = { apng: "APNG", avif: "AVIF", gif: "GIF", webp: "WebP" }
  const {
    createAnimation,
    creatingAnimation,
    preview,
    play,
    stop,
    download,
    encodeError,
  } = animationMakerMessages(language, names[target])
  const messages =
    catalogs[`./animation-to-gif-messages/${language}.json`] ?? en
  return {
    ...messages,
    limit: messages.limit.replace("{format}", names[target]),
    ...(target === "gif"
      ? {}
      : {
          failed: encodeError,
          ready: preview,
        }),
    createAnimation,
    creatingAnimation,
    preview,
    play,
    stop,
    download,
  }
}
