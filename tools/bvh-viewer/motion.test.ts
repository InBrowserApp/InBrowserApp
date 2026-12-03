import { expect, test } from "vitest"
import { parseMotion } from "./motion"
import type { Motion } from "./motion"
import sample from "./wave.bvh?raw"

function rotations(motion: Motion) {
  const result: number[][] = []
  motion.object.traverse((node) => {
    if (node.type === "Bone") result.push(node.quaternion.toArray())
  })
  return result
}

test("shows the exact last recorded pose and can scrub back to the first", () => {
  const motion = parseMotion(sample)
  const first = rotations(motion)
  expect(motion.frames).toBe(60)
  expect(1 / motion.frameTime).toBeCloseTo(30)
  motion.pose(motion.frames - 1)
  expect(rotations(motion)).not.toEqual(first)
  motion.pose(0)
  expect(rotations(motion)).toEqual(first)
  motion.dispose()
})

test("binds motion to the same joints when names are repeated or namespaced", () => {
  const original = parseMotion(sample)
  const renamed = parseMotion(
    sample.replace(/^([\t ]*(?:ROOT|JOINT)[\t ]+)\S+/gm, "$1Rig:Joint")
  )
  original.pose(7)
  renamed.pose(7)
  expect(rotations(renamed)).toEqual(rotations(original))
  original.dispose()
  renamed.dispose()
})

test("rejects a duration that cannot be played", () => {
  expect(() =>
    parseMotion(sample.replace("Frame Time: 0.0333333333", "Frame Time: 0"))
  ).toThrow("Invalid BVH timing")
})
