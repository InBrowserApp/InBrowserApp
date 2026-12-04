// @vitest-environment node

import { readFileSync } from "node:fs"
import { importer } from "@coderline/alphatab/core"
import { expect, test } from "vitest"

test("loads the original sample as a Guitar Pro score with two tracks", () => {
  const bytes = readFileSync(
    new URL("./assets/evening-riff.gp", import.meta.url)
  )
  const score = importer.ScoreLoader.loadScoreFromBytes(bytes)
  expect(score.title).toBe("Evening Riff")
  expect(score.masterBars).toHaveLength(4)
  expect(score.tracks.map(({ name }) => name)).toEqual(["Lead Guitar", "Bass"])
})
