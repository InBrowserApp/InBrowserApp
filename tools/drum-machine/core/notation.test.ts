import { parseOnly } from "abcjs"
import { describe, expect, it } from "vitest"
import { writeDrumAbc } from "./notation"
import { emptyPattern, examplePattern, toggleStep } from "./pattern"

describe("drum notation", () => {
  it("engraves the starter beat with the meter, tempo and drum noteheads", () => {
    const source = writeDrumAbc(examplePattern(), 110)
    expect(source).toContain("M:4/4\nL:1/16\nQ:1/4=110")
    expect(source).toContain(
      "%%percmap F 36\n%%percmap c 38\n%%percmap d 39 triangle\n%%percmap g 42 x"
    )
    expect(source).toContain(
      "K:C clef=perc\n[Fg]2g2 [cg]2g2 [Fg]2g2 [cg]2g2 |]\n"
    )
    const [tune] = parseOnly(source)
    expect(tune!.warnings).toBeUndefined()
    expect(tune!.lines.find((line) => line.staff)?.staff?.[0]?.clef?.type).toBe(
      "perc"
    )
  })

  it("keeps hits on the exact grid steps, including pickups and stacked hits", () => {
    let pattern = emptyPattern()
    for (const [drum, step] of [
      ["hat", 1],
      ["snare", 2],
      ["clap", 2],
      ["hat", 3],
      ["kick", 8],
      ["hat", 15],
    ] as const) {
      pattern = toggleStep(pattern, drum, step)
    }
    const source = writeDrumAbc(pattern, 140, {
      title: "Drum pattern",
      legend: "From top to bottom, hi-hat, clap, snare and kick.",
    })
    expect(source).toContain("T:Drum pattern")
    expect(source).toContain(
      "%%text From top to bottom, hi-hat, clap, snare and kick.\n"
    )
    const [tune] = parseOnly(source)
    expect(tune!.warnings).toBeUndefined()
    let position = 0
    const events = tune!.lines
      .flatMap((line) => line.staff ?? [])
      .flatMap((staff) => staff.voices?.flat() ?? [])
      .filter((event) => event?.el_type === "note")
      .flatMap((event) => {
        const at = position
        position += event.duration * 16
        return event.pitches
          ? [[at, event.pitches.map((pitch) => pitch.name).join("")]]
          : []
      })
    expect(events).toEqual([
      [1, "g"],
      [2, "cd"],
      [3, "g"],
      [8, "F"],
      [15, "g"],
    ])
    expect(position).toBe(16)
  })

  it("prints a full 4/4 measure of rests for an empty pattern", () => {
    const source = writeDrumAbc(emptyPattern(), 90)
    expect(source).toContain("z4 z4 z4 z4 |]")
  })
})
