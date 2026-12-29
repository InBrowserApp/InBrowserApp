import { fitDownloadName } from "./fit-download-name"

export function chatMarkdownName(title: string, index: number) {
  const stem = Array.from(title.slice(0, 120))
    .slice(0, 60)
    .join("")
    .replace(/[<>:"/\\|?*\p{Cc}\p{Bidi_Control}]/gu, "-")
  return fitDownloadName(String(index).padStart(4, "0") + "-" + stem + ".md")
}
