import { findLocalFile, localFolder } from "./local-files"
import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  LoadingManager,
  Mesh,
  Texture,
} from "three"
import { MTLLoader } from "three/addons/loaders/MTLLoader.js"
import { OBJLoader } from "three/addons/loaders/OBJLoader.js"
import type { Group, Material } from "three"
import { triangulateObj } from "./triangulate-obj"

const emptyTexture =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jAtkAAAAASUVORK5CYII="

export function parseObj(source: string, meshOnly = false) {
  return new OBJLoader().parse(triangulateObj(source, meshOnly)) as Group & {
    materialLibraries: string[]
  }
}

export function parseObjForProcessing(source: string) {
  const vertices: number[] = []
  const indices: number[] = []
  for (const line of triangulateObj(source, true).split("\n")) {
    if (!/^[fv]\s/.test(line)) continue
    const [kind, ...values] = line.trimEnd().split(/\s+/)
    if (kind === "v") {
      const [x, y, z] = values
      vertices.push(Number(x), Number(y), Number(z))
      continue
    }
    if (values.length !== 3) throw new Error("Invalid OBJ triangle")
    for (const value of values) {
      const index = Number(value.split("/", 1)[0])
      const count = vertices.length / 3
      const vertex = index < 0 ? count + index : index - 1
      if (!Number.isInteger(vertex) || vertex < 0 || vertex >= count) {
        throw new Error("Invalid OBJ vertex reference")
      }
      indices.push(vertex)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute(
    "position",
    new BufferAttribute(new Float64Array(vertices), 3)
  )
  geometry.setIndex(new BufferAttribute(new Uint32Array(indices), 1))
  return new Mesh(geometry)
}

export async function loadObj(model: File, companions: File[]) {
  const source = await model.text()
  const textureUrls = new Map<File, string>()
  const materialLoaders = new Map<string, ReturnType<MTLLoader["parse"]>>()
  const manager = new LoadingManager()
  let loading = false
  let missingResources = false
  const missingPaths = new Set<string>()
  const ready = new Promise<void>((resolve) => {
    manager.onStart = () => {
      loading = true
    }
    manager.onLoad = resolve
  })
  manager.onError = (url) => {
    missingResources = true
    for (const [file, local] of textureUrls) {
      if (local === url) missingPaths.add(file.webkitRelativePath || file.name)
    }
  }
  manager.setURLModifier((url) => {
    const file = findLocalFile(companions, url)
    if (!file) {
      missingResources = true
      missingPaths.add(url)
      return emptyTexture
    }
    let local = textureUrls.get(file)
    if (!local) {
      local = URL.createObjectURL(file)
      textureUrls.set(file, local)
    }
    return local
  })

  try {
    // Parse first so OBJLoader owns the syntax and triangulation. Preserve
    // its fallback material when an individual OBJ material cannot be found.
    const object = parseObj(source)
    const folder = localFolder(model)
    const libraries = object.materialLibraries.flatMap((reference) =>
      findLocalFile(companions, folder + reference)
        ? [reference]
        : (reference
            .match(/.*?\.mtl(?=\s+|$)/gi)
            ?.map((name) => name.trim()) ?? [reference])
    )
    for (const reference of libraries) {
      const file = findLocalFile(companions, folder + reference)
      if (!file) {
        missingResources = true
        missingPaths.add(reference)
        continue
      }
      const base =
        localFolder(file) ||
        reference.replaceAll("\\", "/").replace(/[^/]*$/, "")
      const loader = new MTLLoader(manager)
      loader.setMaterialOptions({ side: DoubleSide })
      const materials = loader.parse(await file.text(), base)
      for (const name of Object.keys(materials.materialsInfo)) {
        if (!materialLoaders.has(name)) materialLoaders.set(name, materials)
      }
    }

    const defaults = new Set<Material>()
    const replacements = new Set<Material>()
    object.traverse((node) => {
      const mesh = node as Mesh
      if (!mesh.isMesh) return
      function apply(material: Material) {
        const loader = materialLoaders.get(material.name)
        if (loader) {
          defaults.add(material)
          const replacement = loader.create(material.name)
          replacement.vertexColors ||= material.vertexColors
          replacements.add(replacement)
          return replacement
        }
        if (material.name && object.materialLibraries.length)
          missingResources = true
        material.side = DoubleSide
        return material
      }
      mesh.material = Array.isArray(mesh.material)
        ? mesh.material.map(apply)
        : apply(mesh.material)
    })
    for (const material of defaults) material.dispose()
    if (loading) await ready
    for (const material of replacements) {
      for (const [key, value] of Object.entries(material)) {
        if (
          value instanceof Texture &&
          (!value.image || value.image.src === emptyTexture)
        ) {
          Object.assign(material, { [key]: null })
          value.dispose()
        }
      }
    }
    return { object, missingResources, missingPaths: [...missingPaths] }
  } finally {
    for (const url of textureUrls.values()) URL.revokeObjectURL(url)
  }
}
