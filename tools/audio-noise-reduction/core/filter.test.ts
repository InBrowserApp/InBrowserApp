import { expect, it } from "vitest"

import { noiseReductionFilter } from "./filter"

it.each([
  ["light", 24_000, 600, "nr=8:nf=-42"],
  ["medium", 44_100, 1102, "nr=12:nf=-35"],
  ["strong", 48_000, 1200, "nr=18:nf=-30"],
] as const)(
  "compensates two filter hops at the source rate for %s",
  (strength, rate, delay, args) => {
    expect(noiseReductionFilter(strength, rate)).toBe(
      `apad=pad_len=${delay},afftdn=${args},atrim=start_sample=${delay},asetpts=PTS-STARTPTS`
    )
  }
)
