import {
  AnimationMixer,
  Box3,
  Color,
  Group,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  SkeletonHelper,
  SphereGeometry,
  Vector3,
} from "three"
import { BVHLoader } from "three/addons/loaders/BVHLoader.js"
import { disposeModel } from "@workspace/model-mesh/dispose"

export type Motion = ReturnType<typeof parseMotion>

export function parseMotion(text: string) {
  const timing = text.match(
    /^[\t ]*MOTION[\t ]*\r?\n\s*Frames:\s*(\d+)[\t ]*\r?\n\s*Frame[\t ]+Time:\s*(\S+)/m
  )
  const frames = Number(timing?.[1])
  const frameTime = Number(timing?.[2])
  if (
    !text.trimStart().startsWith("HIERARCHY") ||
    !Number.isSafeInteger(frames) ||
    frames < 1 ||
    !Number.isFinite(1 / frameTime) ||
    frameTime <= 0
  ) {
    throw new Error("Invalid BVH timing")
  }

  // Three uses joint names in animation binding paths, where punctuation
  // can be significant. Each preview joint needs its own binding name.
  let jointIndex = 0
  const source = text.replace(
    /^([\t ]*(?:ROOT|JOINT)[\t ]+)\S+/gim,
    (_, prefix: string) => prefix + "BvhJoint" + jointIndex++
  )
  const { skeleton, clip } = new BVHLoader().parse(source)
  const root = skeleton.bones[0]
  const times = clip.tracks[0]?.times
  if (
    !root ||
    skeleton.bones.length < 2 ||
    times?.length !== frames ||
    !Number.isFinite(clip.duration) ||
    !clip.validate()
  ) {
    throw new Error("Invalid BVH motion")
  }

  const object = new Group()
  object.add(root)
  const mixer = new AnimationMixer(root)
  const action = mixer.clipAction(clip).play()
  mixer.update(0)
  const { x, z } = root.position
  const helper = new SkeletonHelper(object)
  // The helper sits inside the same group as the joints. Use their shared
  // local coordinate space without applying the group's transform twice.
  helper.matrix = new Matrix4()
  helper.frustumCulled = false
  helper.setColors(new Color(0x2563d4), new Color(0x54a8e7))
  object.add(helper)
  object.updateMatrixWorld(true)
  const bounds = new Box3().setFromObject(object)
  const size = bounds.getSize(new Vector3())
  const extent = size.length()
  if (!Number.isFinite(extent) || extent === 0) {
    disposeModel(object)
    throw new Error("Invalid BVH skeleton bounds")
  }

  const dot = new SphereGeometry(extent * 0.008, 8, 6)
  const color = new MeshBasicMaterial({ color: 0x367edf })
  for (const joint of skeleton.bones) joint.add(new Mesh(dot, color))

  return {
    object,
    center: bounds.getCenter(new Vector3()),
    size,
    zUp: false,
    frames,
    frameTime,
    pose(frame: number) {
      action.time = times[frame]!
      mixer.update(0)
      object.position.set(x - root.position.x, 0, z - root.position.z)
    },
    dispose() {
      mixer.stopAllAction()
      mixer.uncacheRoot(root)
      disposeModel(object)
    },
  }
}
