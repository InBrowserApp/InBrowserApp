import { animationFormatNames } from "./animation-conversion-links"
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

function animationCopy(language: string) {
  return catalogs[`./animation-to-gif-messages/${language}.json`] ?? en
}

export function relatedAnimationConversionsTitle(language: string) {
  return animationCopy(language).relatedTitle
}

export function animationConversionMessages(
  language: string,
  target: "apng" | "avif" | "gif" | "webp" = "gif"
) {
  const {
    createAnimation,
    creatingAnimation,
    preview,
    play,
    stop,
    download,
    encodeError,
  } = animationMakerMessages(language, animationFormatNames[target])
  const messages = animationCopy(language)
  return {
    ...messages,
    limit: messages.limit.replace("{format}", animationFormatNames[target]),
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
