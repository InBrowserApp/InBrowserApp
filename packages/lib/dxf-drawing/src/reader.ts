import { TransformColor } from "dxf-viewer/src/ColorTransform.js"
import { DxfFetcher } from "dxf-viewer/src/DxfFetcher.js"
import { DxfScene } from "dxf-viewer/src/DxfScene.js"
import { DxfWorker } from "dxf-viewer/src/DxfWorker.js"
import { SceneReader } from "dxf-viewer/src/SceneReader.js"
import { dxfEncoding } from "./encoding"

import { emptyBounds, include, primitivePath } from "./vector"
import type { Primitive } from "dxf-viewer/src/SceneReader.js"
import type { VectorDrawing } from "./vector"

type ShapeGroup = { type: Primitive["type"]; color: string; paths: string[] }

const surveyFoot = 1_200_000 / 3937
// DXF $INSUNITS values, with index zero left unitless.
const millimetersByUnit = [
  undefined,
  25.4,
  304.8,
  1_609_344,
  1,
  10,
  1000,
  1e6,
  0.0000254,
  0.0254,
  914.4,
  1e-7,
  1e-6,
  0.001,
  100,
  1e4,
  1e5,
  1e12,
  149_597_870_700_000,
  9.4607304725808e18,
  3.085677581491367e19,
  surveyFoot,
  surveyFoot / 12,
  surveyFoot * 3,
  surveyFoot * 5280,
]

export function drawingColor(color: number) {
  const rgb = TransformColor(color, 0xffffff, true, true) & 0xffffff
  return `#${rgb.toString(16).padStart(6, "0")}`
}

function shape({ type, paths, color }: ShapeGroup) {
  const d = paths.join("")
  if (type === "TRIANGLE") return `<path d="${d}" fill="${color}"/>`
  const style =
    type === "POINT" ? ' stroke-linecap="round" stroke-width="2"' : ""
  return `<path d="${d}" fill="none" stroke="${color}"${style} vector-effect="non-scaling-stroke"/>`
}

export async function readDrawingGeometry(file: File, fonts: string[] = []) {
  const encoding = dxfEncoding(await file.slice(0, 65536).text())
  const url = URL.createObjectURL(file)
  try {
    const { scene, dxf } = await new DxfWorker(null).Load(url, fonts, {
      fileEncoding: encoding,
      retainParsedDxf: true,
      sceneOptions: {
        suppressPaperSpace: true,
        arcTessellationAngle: Math.PI / 180,
      },
    })
    return sceneGeometry(scene, dxf.header?.$INSUNITS)
  } finally {
    URL.revokeObjectURL(url)
  }
}

function sceneGeometry(scene: unknown, units: unknown) {
  const reader = new SceneReader(scene)
  const layers = [...reader.GetLayers()]
  const hiddenLayers = new Set(
    layers.filter((layer) => layer.visible === false).map((layer) => layer.name)
  )
  function* readPrimitives({ visibleOnly = false } = {}) {
    for (const primitive of reader.ReadPrimitives()) {
      if (
        primitive.vertices.length &&
        primitive.vertices.every(
          ([x, y]) => Number.isFinite(x) && Number.isFinite(y)
        ) &&
        (!visibleOnly || !hiddenLayers.has(primitive.layer ?? "0"))
      )
        yield primitive
    }
  }

  return {
    layers,
    origin: reader.GetOrigin(),
    readPrimitives,
    millimetersPerUnit: millimetersByUnit[Number(units)],
  }
}

const cutEntities = new Set([
  "LINE",
  "POLYLINE",
  "LWPOLYLINE",
  "ARC",
  "CIRCLE",
  "ELLIPSE",
  "SPLINE",
  "INSERT",
])

export async function readCuttingGeometry(file: File) {
  const encoding = dxfEncoding(await file.slice(0, 65536).text())
  const url = URL.createObjectURL(file)
  try {
    const dxf = await new DxfFetcher(url, encoding).Fetch()
    let omitted = false
    const visited = new Set<string>()
    const hiddenLayers = new Set(
      Object.entries(dxf.tables?.layer?.layers ?? {})
        .filter(([, layer]) => layer.visible === false || layer.frozen)
        .map(([name]) => name)
    )
    type Entity = (typeof dxf.entities)[number]

    function keepOutlines(entities: Entity[], inBlock = false): Entity[] {
      return entities.filter((entity) => {
        if (entity.inPaperSpace || entity.hidden) return false
        // Layer 0 inside a block inherits the layer of its INSERT.
        if (
          entity.layer &&
          !(inBlock && entity.layer === "0") &&
          hiddenLayers.has(entity.layer)
        )
          return false
        const elevation = entity.vertices?.[0]?.z ?? 0
        const nonPlanar =
          entity.vertices?.some(({ z }) => (z ?? 0) !== elevation) ||
          entity.extrusionDirection?.x ||
          entity.extrusionDirection?.y
        if (!cutEntities.has(entity.type) || nonPlanar) {
          omitted = true
          return false
        }
        if (entity.type === "INSERT") {
          const name = entity.name
          const blocks = dxf.blocks
          if (!name || !blocks || !Object.hasOwn(blocks, name)) {
            omitted = true
            return false
          }
          if (!visited.has(name)) {
            visited.add(name)
            const block = blocks[name]
            if (block?.entities)
              block.entities = keepOutlines(block.entities, true)
          }
        }
        return true
      })
    }

    dxf.entities = keepOutlines(dxf.entities)
    const rendering = new DxfScene({
      sceneOptions: {
        suppressPaperSpace: true,
        arcTessellationAngle: Math.PI / 180,
      },
    })
    await rendering.Build(dxf, [])
    const { readPrimitives, millimetersPerUnit } = sceneGeometry(
      rendering.scene,
      dxf.header?.$INSUNITS
    )
    const paths = []
    for (const primitive of readPrimitives({ visibleOnly: true })) {
      if (primitive.type === "POLYLINE") paths.push(primitive.vertices)
      else omitted = true
    }
    return {
      paths,
      millimetersPerUnit,
      omitted: omitted || rendering.numEntitiesSkipped > 0,
    }
  } finally {
    URL.revokeObjectURL(url)
  }
}

export type DrawingPrimitive = Primitive

export async function readVectorDrawing(
  file: File,
  fonts: string[] = []
): Promise<VectorDrawing> {
  const {
    layers: sourceLayers,
    readPrimitives,
    millimetersPerUnit,
  } = await readDrawingGeometry(file, fonts)
  const layers = new Map(
    sourceLayers.map((layer) => [
      layer.name,
      {
        bounds: emptyBounds(),
        groups: new Map<string, ShapeGroup>(),
        visible: layer.visible ?? true,
        label: layer.displayName,
        color: drawingColor(layer.color),
      },
    ])
  )
  for (const primitive of readPrimitives()) {
    const name = primitive.layer ?? "0"
    const color = drawingColor(primitive.color)
    let layer = layers.get(name)
    if (!layer) {
      layer = {
        bounds: emptyBounds(),
        groups: new Map(),
        visible: true,
        label: name,
        color,
      }
      layers.set(name, layer)
    }
    for (const [x, y] of primitive.vertices) include(layer.bounds, x, y)
    const key = `${primitive.type}:${color}`
    let group = layer.groups.get(key)
    if (!group) {
      group = { type: primitive.type, color, paths: [] }
      layer.groups.set(key, group)
    }
    group.paths.push(primitivePath(primitive))
  }
  return {
    layers: [...layers].flatMap(([name, { groups, ...layer }]) =>
      groups.size
        ? [
            {
              ...layer,
              name,
              content: [...groups.values()].map(shape).join("\n"),
            },
          ]
        : []
    ),
    millimetersPerUnit,
  }
}
