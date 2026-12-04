import { LoadingManager, Mesh } from "three"
import { FBXLoader } from "three/addons/loaders/FBXLoader.js"
import { clearUnavailableTextures } from "./dispose"
import { findLocalFile, localFolder } from "./local-files"

const whitePixel =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAEALAAAAAABAAEAAAIBTAA7"

export async function loadFbx(model: File, companions: File[]) {
  const buffer = await model.arrayBuffer()
  const manager = new LoadingManager()
  const localUrls = new Map<File, string>()
  const embeddedUrls = new Set<string>()
  let loading = false
  const ready = new Promise<void>((resolve) => {
    manager.onStart = () => {
      loading = true
    }
    manager.onLoad = resolve
  })
  let missingResources = false
  manager.onError = () => {
    missingResources = true
  }
  manager.setURLModifier((reference) => {
    if (reference.startsWith("blob:")) {
      embeddedUrls.add(reference)
      return reference
    }
    if (reference.startsWith("data:")) return reference

    const file = findLocalFile(companions, reference)
    if (!file) {
      missingResources = true
      return whitePixel
    }
    let url = localUrls.get(file)
    if (!url) {
      url = URL.createObjectURL(file)
      localUrls.set(file, url)
    }
    return url
  })

  try {
    const object = new FBXLoader(manager).parse(buffer, localFolder(model))
    if (loading) await ready
    object.traverse((node) => {
      if (!(node instanceof Mesh)) return
      const materials = Array.isArray(node.material)
        ? node.material
        : [node.material]
      for (const material of materials) {
        if (clearUnavailableTextures(material, whitePixel))
          missingResources = true
      }
    })
    return { object, animations: object.animations, missingResources }
  } finally {
    for (const url of localUrls.values()) URL.revokeObjectURL(url)
    for (const url of embeddedUrls) URL.revokeObjectURL(url)
  }
}
