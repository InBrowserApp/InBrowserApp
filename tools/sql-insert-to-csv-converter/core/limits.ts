export const maxBytes = 5_000_000
export function tooLarge(text: string) {
  return (
    text.length > maxBytes || new TextEncoder().encode(text).length > maxBytes
  )
}
