export function joinLines(
  text: string,
  { keepParagraphs, addSpaces }: { keepParagraphs: boolean; addSpaces: boolean }
) {
  const separator = addSpaces ? " " : ""
  return text
    .replaceAll("\u2029", "\n\n")
    .split(/\r\n?|[\n\u2028]/)
    .map((line) => line.trim())
    .join("\n")
    .trim()
    .replace(/\n+/g, (breaks) =>
      keepParagraphs && breaks.length > 1 ? "\n\n" : separator
    )
}
