import { expect, it } from "vitest"
import { splitRent } from "./split"
const pair = [
  { name: "", area: "12", people: 1 },
  { name: "", area: "18", people: 2 },
]
it("divides each private area among its residents and common space among everyone", () => {
  expect(splitRent("1800", "30", pair).shares).toEqual([
    { residents: [66000n], total: 66000n },
    { residents: [57000n, 57000n], total: 114000n },
  ])
  expect(splitRent("١٨٠٠", "٠", pair).shares?.[1]?.residents).toEqual([
    54000n,
    54000n,
  ])
})
it("assigns indivisible cents to the largest personal remainders in stable order", () => {
  const rooms = [
    { ...pair[0]!, area: "1.111", people: 3 },
    { ...pair[1]!, area: "1,111", people: 1 },
  ]
  expect(splitRent("10.01", "0", rooms).shares).toEqual([
    { residents: [167n, 167n, 167n], total: 501n },
    { residents: [500n], total: 500n },
  ])
})
it("does not price incomplete or invalid rooms", () => {
  expect(splitRent("1.001", "-1", [{ ...pair[0]!, area: "0" }]).errors).toEqual(
    { rent: true, common: true, areas: [true] }
  )
  expect(splitRent("15", "", pair).shares).toBeUndefined()
  expect(
    splitRent("15", "0", [{ ...pair[1]!, area: "" }]).shares
  ).toBeUndefined()
})

it("explains the extra cent even across separate single rooms", () => {
  const rooms = Array(3).fill(pair[0])
  const split = splitRent("100", "0", rooms)
  expect(split.shares?.map((room) => room.total)).toEqual([3334n, 3333n, 3333n])
  expect(split.rounded).toBe(true)
  expect(splitRent("99", "0", rooms).rounded).toBe(false)
})
