import type { AnimationClip, Object3D, Vector3 } from "three"
import type { LasSummary } from "@workspace/model-mesh/las"
import type { PlySummary } from "@workspace/model-mesh/ply"
import type { LengthUnit } from "../../../lib/model-length-format"

type ParsedModel = {
  object: Object3D
  missingResources?: boolean
  missingPaths?: string[]
  animations?: AnimationClip[]
  ply?: PlySummary
  las?: LasSummary
}

type FormatOptions = {
  extensions: string[]
  companions?: { accept: string[]; labels: string[] }
  example: { name: string; read: () => Promise<BlobPart> }
  zUp: boolean
  unit?: LengthUnit
  parse: (
    file: File,
    files: File[],
    signal: AbortSignal
  ) => Promise<ParsedModel>
}

async function parseCad(
  file: File,
  signal: AbortSignal,
  format: "step" | "iges"
) {
  const [{ loadCadModel }, { makeCadMesh }, { Color, Group }] =
    await Promise.all([
      import("@workspace/model-mesh/cad-loader"),
      import("@workspace/model-mesh/cad-scene"),
      import("three"),
    ])
  const model = await loadCadModel(file, format, signal)
  if (!model) throw new Error(`No ${format.toUpperCase()} surfaces`)
  const object = new Group()
  const color = new Color(0x659ce8)
  for (const mesh of model.meshes) object.add(makeCadMesh(mesh, color))
  return { object }
}

const formats = {
  stl: {
    extensions: [".stl"],
    example: {
      name: "mounting-bracket.stl",
      read: async () => (await import("./mounting-bracket.stl?raw")).default,
    },
    zUp: true,
    async parse(file) {
      const { parseStl } = await import("@workspace/model-mesh/stl")
      return { object: parseStl(await file.arrayBuffer()) }
    },
  },
  obj: {
    extensions: [".obj"],
    companions: {
      accept: [".mtl", "image/*"],
      labels: [".mtl", "PNG", "JPG", "WebP"],
    },
    example: {
      name: "mounting-bracket.obj",
      read: async () => (await import("./mounting-bracket.obj?raw")).default,
    },
    zUp: false,
    async parse(file, files) {
      const { loadObj } = await import("@workspace/model-mesh/obj")
      return loadObj(
        file,
        files.filter((candidate) => candidate !== file)
      )
    },
  },
  ply: {
    extensions: [".ply"],
    example: {
      name: "colored-terrain.ply",
      read: async () => (await import("./ply-example")).terrainExample(),
    },
    zUp: false,
    async parse(file, _files, signal) {
      const { loadPly } = await import("@workspace/model-mesh/ply")
      return loadPly(file, signal)
    },
  },
  las: {
    extensions: [".las", ".laz"],
    example: {
      name: "terrain.las",
      read: async () =>
        (await import("@workspace/model-mesh/las-example")).terrainLas(),
    },
    zUp: true,
    async parse(file, _files, signal) {
      const { loadLas } = await import("@workspace/model-mesh/las")
      return loadLas(file, signal)
    },
  },
  gltf: {
    extensions: [".glb", ".gltf"],
    unit: "meter",
    companions: {
      accept: [".bin", "image/*"],
      labels: [".bin", "PNG", "JPG", "WebP"],
    },
    example: {
      name: "orbiting-pyramid.gltf",
      read: async () => (await import("./orbiting-pyramid.gltf?raw")).default,
    },
    zUp: false,
    async parse(file, files) {
      const { loadGltf } = await import("@workspace/model-mesh/gltf")
      return loadGltf(
        file,
        files.filter((candidate) => candidate !== file)
      )
    },
  },
  fbx: {
    extensions: [".fbx"],
    companions: {
      accept: ["image/*"],
      labels: ["PNG", "JPG", "WebP"],
    },
    example: {
      name: "rotating-pyramid.fbx",
      read: async () => (await import("./rotating-pyramid.fbx?raw")).default,
    },
    zUp: false,
    async parse(file, files) {
      const { loadFbx } = await import("@workspace/model-mesh/fbx")
      return loadFbx(
        file,
        files.filter((candidate) => candidate !== file)
      )
    },
  },
  usdz: {
    extensions: [".usdz"],
    example: {
      name: "desk-organizer.usdz",
      async read() {
        const { default: url } = await import("./desk-organizer.usdz?url")
        const response = await fetch(url)
        if (!response.ok) throw new Error("Could not read the example")
        return response.blob()
      },
    },
    zUp: false,
    async parse(file) {
      const { loadUsdz } = await import("@workspace/model-mesh/usdz")
      return loadUsdz(file)
    },
  },
  "3mf": {
    extensions: [".3mf"],
    unit: "millimeter",
    example: {
      name: "print-brackets.3mf",
      async read() {
        const { default: url } = await import("./print-brackets.3mf?url")
        const response = await fetch(url)
        if (!response.ok) throw new Error("Could not read the example")
        return response.blob()
      },
    },
    zUp: true,
    async parse(file) {
      const { load3mf } = await import("@workspace/model-mesh/three-mf")
      return { object: await load3mf(await file.arrayBuffer()) }
    },
  },
  step: {
    extensions: [".step", ".stp"],
    unit: "millimeter",
    example: {
      name: "mounting-bracket.step",
      read: async () =>
        (await import("@workspace/model-mesh/step-example")).exampleStepFile(),
    },
    zUp: true,
    parse: (file, _files, signal) => parseCad(file, signal, "step"),
  },
  iges: {
    extensions: [".igs", ".iges"],
    unit: "millimeter",
    example: {
      name: "stepped-part.igs",
      read: async () =>
        (await import("@workspace/model-mesh/iges-example")).readIgesExample(),
    },
    zUp: true,
    parse: (file, _files, signal) => parseCad(file, signal, "iges"),
  },
} satisfies Record<string, FormatOptions>

export type ModelFormat = keyof typeof formats
export type OpenModel = {
  name: string
  object: Object3D
  center: Vector3
  size: Vector3
  missingResources?: boolean
  missingPaths?: string[]
  animations?: AnimationClip[]
  ply?: PlySummary
  las?: LasSummary
  zUp: boolean
  unit?: LengthUnit
  dispose: () => void
}

export function getModelFormat(format: ModelFormat): FormatOptions {
  return formats[format]
}

export async function exampleFile(format: ModelFormat) {
  const { example } = formats[format]
  return new File([await example.read()], example.name)
}

export async function loadModel(
  files: File[],
  format: ModelFormat,
  signal: AbortSignal,
  { preciseBounds = false } = {}
): Promise<OpenModel> {
  signal.throwIfAborted()
  const options = getModelFormat(format)
  const file = files.find((candidate) => {
    const name = candidate.name.toLowerCase()
    return options.extensions.some((extension) => name.endsWith(extension))
  })
  if (!file) throw new Error("Missing model")

  const [
    { object, missingResources, missingPaths, animations, ply, las },
    { Box3, Vector3 },
    { disposeModel },
  ] = await Promise.all([
    options.parse(file, files, signal),
    import("three"),
    import("@workspace/model-mesh/dispose"),
  ])
  const bounds = new Box3().setFromObject(object, preciseBounds)
  const size = bounds.getSize(new Vector3())
  const center = bounds.getCenter(new Vector3())
  if (
    bounds.isEmpty() ||
    (size.lengthSq() === 0 && ply?.pointSize === undefined && !las) ||
    !Number.isFinite(size.lengthSq()) ||
    !Number.isFinite(center.lengthSq())
  ) {
    disposeModel(object)
    throw new Error("Invalid model bounds")
  }
  return {
    name: file.name,
    object,
    size,
    center,
    missingResources,
    missingPaths,
    animations,
    ply,
    las,
    zUp: options.zUp,
    unit: options.unit,
    dispose: () => disposeModel(object),
  }
}
