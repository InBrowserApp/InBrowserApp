export type Side = "white" | "black"
export type Game = {
  white: number
  black: number
  active: Side
  since: number | null
  increment: number
}

export function start(minutes: number, increment: number, now: number): Game {
  return {
    white: minutes * 60000,
    black: minutes * 60000,
    active: "white",
    since: now,
    increment: increment * 1000,
  }
}

export function remaining(game: Game, now: number) {
  const elapsed = game.since === null ? 0 : Math.max(0, now - game.since)
  return Math.max(0, game[game.active] - elapsed)
}

// Settle the active player's elapsed time on every action, even between ticks.
export function advance(
  game: Game,
  action: Side | "pause" | "resume" | "tick",
  now: number
): Game {
  const side = game.active
  const left = remaining(game, now)
  if (!left || action === "pause") {
    return { ...game, [side]: left, since: null }
  }
  if (game.since === null) {
    return action === "resume" ? { ...game, since: now } : game
  }
  if (action !== side) return game
  return {
    ...game,
    [side]: left + game.increment,
    active: side === "white" ? "black" : "white",
    since: now,
  }
}

export function formatTime(ms: number) {
  const seconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  return minutes + ":" + String(seconds % 60).padStart(2, "0")
}
