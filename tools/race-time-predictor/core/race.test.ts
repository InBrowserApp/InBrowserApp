import { expect, test } from "vitest"
import { elapsed, predict, courses } from "./race"

test("accepts elapsed minutes, optional components and local digits", () => {
  expect(elapsed({ hours: "", minutes: " ９０ ", seconds: "" })).toBe(5400)
  expect(elapsed({ hours: "٠١", minutes: "๒๕", seconds: "३४" })).toBe(5134)
})
test("rejects invalid time parts and non-race times", () => {
  for (const minutes of [
    "",
    "0",
    "2.5",
    "-3",
    "1e3",
    "1:20",
    "9999999999999999999",
  ]) {
    expect(elapsed({ hours: "", minutes, seconds: "59" })).toBeNull()
  }
  expect(elapsed({ hours: "2", minutes: "5", seconds: "60" })).toBeNull()
})
test("uses the original duration and rounds pace separately", () => {
  const rows = predict(1500, 5, false)
  expect(rows[1]).toEqual({
    race: "five",
    actual: true,
    time: "0:25:00",
    pace: "5:00",
    paceTime: "0:05:00",
  })
  expect(rows[2]).toEqual({
    race: "ten",
    actual: false,
    time: "0:52:07",
    pace: "5:13",
    paceTime: "0:05:13",
  })
  expect(rows[4]?.time).toBe("1:55:00")
  expect(rows[5]?.time).toBe("3:59:47")
  expect(predict(1500, 5, true)[1]?.pace).toBe("8:03")
})
test("identifies the selected race and leaves predictions unchanged when changing pace units", () => {
  for (const [race, km] of courses) {
    const rows = predict(7210, km, false)
    expect(rows.filter((r) => r.actual).map((r) => r.race)).toEqual([race])
    expect(rows.find((r) => r.actual)?.time).toBe("2:00:10")
    expect(rows.map((r) => r.time)).toEqual(
      predict(7210, km, true).map((r) => r.time)
    )
  }
})

test("rounds an exact half-second pace up on a ten-mile course", () => {
  expect(predict(4145, courses[3][1], true)[3]?.pace).toBe("6:55")
})

test("preserves the half second for a mile converted to pace per kilometer", () => {
  const result = predict(12573, courses[0][1], false)[0]!
  expect(result.pace).toBe("130:13")
  expect(result.paceTime).toBe("2:10:13")
})
