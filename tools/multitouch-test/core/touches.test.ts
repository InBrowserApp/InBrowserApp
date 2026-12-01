import { describe, expect, it } from "vitest"

import { createSession, moveTouch, startTouch } from "./touches"

const point = { x: 0.2, y: 0.4 }

describe("touch session", () => {
  it("records simultaneous contacts and retains the highest count as they lift", () => {
    const session = createSession()
    expect(startTouch(session, 34, point)).toBe(true)
    expect(startTouch(session, 900, point)).toBe(true)
    expect(startTouch(session, 34, point)).toBe(false)
    expect(session.peak).toBe(2)
    session.touches.delete(34)
    expect(session.touches.size).toBe(1)
    expect(session.peak).toBe(2)
    startTouch(session, 64, point)
    expect(session.touches.get(64)?.label).toBe(1)
    expect(session.touches.get(900)?.label).toBe(2)
    expect(session.peak).toBe(2)
  })

  it("moves a known contact without changing its label or peak", () => {
    const session = createSession()
    expect(moveTouch(session, 7, point)).toBe(false)
    startTouch(session, 7, point)
    expect(moveTouch(session, 7, { x: 0.75, y: 1 })).toBe(true)
    expect(session.touches.get(7)).toEqual({ x: 0.75, y: 1, label: 1 })
    expect(session.peak).toBe(1)
  })

  it("starts a fresh test with no active touches and a zero peak", () => {
    const previous = createSession()
    startTouch(previous, 3, point)
    const next = createSession()
    expect(next.touches.size).toBe(0)
    expect(next.peak).toBe(0)
    expect(previous.touches.size).toBe(1)
  })
})
