import { expect, it } from "vitest"
import { atlasCoordinates, readCoordinates } from "./coordinates"
import { gridFrames, packSprites, reserveSpriteName } from "./layout"

it("keeps unique extractable PNG names for duplicate and path-like inputs", () => {
  expect(
    [
      "walk.png",
      "a/walk.png",
      "b\\walk.png",
      "walk-2.png",
      "../.png",
      "bad:name.jpg",
    ].map(reserveSpriteName())
  ).toEqual([
    "walk.png",
    "walk-2.png",
    "walk-3.png",
    "walk-2-2.png",
    "sprite.png",
    "bad-name.png",
  ])
})

it("reserves portable ZIP names for case aliases, Unicode equivalents, and controls", () => {
  expect(
    [
      "UI/Idle.png",
      "ui/idle.png",
      "caf\u00e9.png",
      "cafe\u0301.png",
      "CON.png",
      "lpt1.asset.png",
      "name\u0000red.png",
      "name\u0000green.png",
    ].map(reserveSpriteName())
  ).toEqual([
    "Idle.png",
    "idle-2.png",
    "café.png",
    "café-2.png",
    "_CON.png",
    "_lpt1.asset.png",
    "name-red.png",
    "name-green.png",
  ])
})

it("packs differently sized images at their original scale and round-trips coordinates", () => {
  const sprites = [
    { name: "walk.png", width: 31, height: 24 },
    { name: "run.png", width: 18, height: 12 },
    { name: "jump.png", width: 9, height: 25 },
    { name: "walk.png", width: 66, height: 28 },
  ]
  const layout = packSprites(sprites, 3)
  const { width, height, frames } = layout
  expect(frames.map(({ name }) => name)).toEqual([
    "walk.png",
    "run.png",
    "jump.png",
    "walk-2.png",
  ])
  expect(frames.map(({ width, height }) => [width, height])).toEqual(
    sprites.map(({ width, height }) => [width, height])
  )
  for (const [index, frame] of frames.entries()) {
    expect(frame.x).toBeGreaterThanOrEqual(0)
    expect(frame.y).toBeGreaterThanOrEqual(0)
    expect(frame.x + frame.width).toBeLessThanOrEqual(width)
    expect(frame.y + frame.height).toBeLessThanOrEqual(height)
    for (const other of frames.slice(index + 1)) {
      expect(
        frame.x + frame.width + 3 <= other.x ||
          other.x + other.width + 3 <= frame.x ||
          frame.y + frame.height + 3 <= other.y ||
          other.y + other.height + 3 <= frame.y
      ).toBe(true)
    }
  }
  const metadata = atlasCoordinates(layout)
  expect(metadata.frames["walk.png"]).toMatchObject({
    rotated: false,
    trimmed: false,
    sourceSize: { w: 31, h: 24 },
  })
  expect(metadata.meta).toMatchObject({
    image: "sprite-sheet.png",
    size: { w: width, h: height },
  })
  expect(readCoordinates(metadata, layout)).toEqual(frames)
  expect(packSprites(sprites.slice(0, 1), 0)).toEqual({
    width: 31,
    height: 24,
    frames: [{ ...sprites[0], x: 0, y: 0 }],
  })
})

it("splits a grid in reading order with gaps and an outer margin", () => {
  expect(
    gridFrames(
      { width: 33, height: 27 },
      { columns: 3, rows: 2, gap: 1, margin: 2 }
    )
  ).toEqual(
    Array.from({ length: 6 }, (_, index) => ({
      x: (index % 3) * 10 + 2,
      y: Math.floor(index / 3) * 12 + 2,
      width: 9,
      height: 11,
      name: `sprite-00${index + 1}.png`,
    }))
  )
})

it("rejects invalid and nonuniform grids rather than discarding partial pixels", () => {
  const size = { width: 120, height: 100 }
  const grid = { columns: 2, rows: 2, gap: 0, margin: 0 }
  for (const options of [
    { columns: 1.5 },
    { columns: 0 },
    { rows: 0 },
    { gap: -1 },
    { margin: -1 },
    { columns: 256, rows: 256 },
    { columns: 7 },
    { rows: 7 },
    { gap: 120 },
    { gap: 100 },
  ])
    expect(gridFrames(size, { ...grid, ...options })).toBeNull()
})

it("accepts optional metadata but rejects incorrect atlas dimensions or unsupported transforms", () => {
  const size = { width: 40, height: 50 }
  const frame = { x: 3, y: 4, w: 10, h: 15 }
  const entry = { frame, rotated: false, trimmed: false }
  const valid = [
    { frames: { "./walk.png": entry } },
    { frames: { "./walk.png": entry }, meta: {} },
  ]
  for (const input of valid)
    expect(readCoordinates(input, size)).toEqual([
      { name: "walk.png", x: 3, y: 4, width: 10, height: 15 },
    ])
  for (const input of [
    null,
    [],
    "metadata",
    {},
    { frames: [] },
    { frames: {} },
    { frames: { a: [] } },
    { frames: { a: {} } },
    { frames: { a: { ...entry, rotated: true } } },
    { frames: { a: { ...entry, trimmed: true } } },
  ])
    expect(readCoordinates(input, size)).toBeNull()
  for (const dims of [
    { w: 39, h: 50 },
    { w: 40, h: 49 },
  ])
    expect(
      readCoordinates({ frames: { a: entry }, meta: { size: dims } }, size)
    ).toBeNull()
  const oversize = Object.fromEntries(
    Array.from({ length: 65_536 }, (_, i) => [`sprite-${i}`, entry])
  )
  expect(readCoordinates({ frames: oversize }, size)).toBeNull()
})

it("validates every frame rectangle before cropping", () => {
  const size = { width: 40, height: 50 }
  const frame = { x: 3, y: 4, w: 10, h: 15 }
  for (const patch of [
    { x: "3" },
    { y: 4.5 },
    { w: 10.5 },
    { h: "15" },
    { x: -1 },
    { y: -1 },
    { w: 0 },
    { h: 0 },
    { x: 39 },
    { y: 49 },
  ]) {
    expect(
      readCoordinates(
        { frames: { a: { frame: { ...frame, ...patch } } } },
        size
      )
    ).toBeNull()
  }
})
