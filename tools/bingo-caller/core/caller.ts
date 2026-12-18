export type Game = 75 | 90
export const letters = "BINGO"
export function formatCall(number: number, game: Game) {
  return game === 75
    ? letters[Math.floor((number - 1) / 15)] + " " + number
    : String(number)
}

export function drawOrder(game: Game) {
  const balls = Array.from({ length: game }, (_, i) => i + 1)
  const bytes = new Uint8Array(128)
  let cursor = bytes.length
  for (let n = game; n > 1; n--) {
    // Reject the partial range at the top of a byte to avoid modulo bias.
    const limit = 256 - (256 % n)
    let byte: number
    do {
      if (cursor === bytes.length) {
        crypto.getRandomValues(bytes)
        cursor = 0
      }
      byte = bytes[cursor++]!
    } while (byte >= limit)
    const i = byte % n
    const last = balls[n - 1]!
    balls[n - 1] = balls[i]!
    balls[i] = last
  }
  return balls
}
