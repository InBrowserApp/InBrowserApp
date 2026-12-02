const offbeats = 0b1010_1010

const exercises = Array.from({ length: 256 }, (_, mask) => mask).filter(
  (mask) => {
    const hits = mask.toString(2).replaceAll("0", "").length
    return hits >= 3 && hits <= 6 && (mask & offbeats) !== 0
  }
)

export const beats = [0, 1, 2, 3] as const
export const tempos = [60, 80, 100] as const

export function newRhythm(previous: number) {
  const choices = exercises.filter((exercise) => exercise !== previous)
  return choices[Math.floor(Math.random() * choices.length)]!
}

export function hasHit(rhythm: number, position: number) {
  return (rhythm & (1 << position)) !== 0
}

export function toggleHit(rhythm: number, position: number) {
  return rhythm ^ (1 << position)
}

export function compareRhythms(attempt: number, answer: number) {
  const difference = attempt ^ answer
  return beats.map((beat) => ((difference >> (beat * 2)) & 3) === 0)
}
