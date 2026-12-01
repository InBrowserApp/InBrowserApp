type Point = { x: number; y: number }
type Touch = Point & { label: number }
type TouchSession = { touches: Map<number, Touch>; peak: number }

function createSession(): TouchSession {
  return { touches: new Map(), peak: 0 }
}

function startTouch(session: TouchSession, pointerId: number, point: Point) {
  if (session.touches.has(pointerId)) return false
  const used = new Set(
    Array.from(session.touches.values(), (touch) => touch.label)
  )
  let label = 1
  while (used.has(label)) label++
  session.touches.set(pointerId, { ...point, label })
  session.peak = Math.max(session.peak, session.touches.size)
  return true
}

function moveTouch(session: TouchSession, pointerId: number, point: Point) {
  const touch = session.touches.get(pointerId)
  if (!touch) return false
  Object.assign(touch, point)
  return true
}

export { createSession, moveTouch, startTouch }
export type { Touch }
