import { LoadingManager } from "three"
import { USDLoader } from "three/addons/loaders/USDLoader.js"
import type { Group } from "three"

export async function loadUsdz(file: File) {
  const manager = new LoadingManager()
  let missingResources = false
  manager.onError = () => {
    missingResources = true
  }
  manager.setURLModifier((url) => {
    // Embedded textures use object URLs. Missing package entries can fall
    // back to a regular URL in Three.js, so resolve them to a local error.
    return url.startsWith("blob:") ? url : "data:,"
  })

  const data = await file.arrayBuffer()
  const object = await new Promise<Group>((resolve, reject) => {
    new USDLoader(manager).parse(data, "", resolve, reject)
  })
  // Fit bounds depend on the world transforms of bones in sibling branches.
  object.updateMatrixWorld(true)
  return { object, missingResources }
}
