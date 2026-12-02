export const speeds = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 4] as const
export type Speed = (typeof speeds)[number]
