import type { IfcAPI } from "web-ifc"
import type {
  ElementInfo,
  Geometry,
  Model,
  Placement,
  PropertyGroup,
} from "./types"

// web-ifc's streamed mesh transformations already orient IFC's Z-up data for a Y-up scene.
export function readModel(api: IfcAPI, modelId: number): Model {
  const geometries = new Map<number, Geometry>()
  const placements: Placement[] = []
  api.StreamAllMeshes(modelId, ({ expressID, geometries: items }) => {
    for (let i = 0; i < items.size(); i++) {
      const {
        color,
        geometryExpressID: geometryId,
        flatTransformation,
        geomType,
      } = items.get(i)
      if (geomType !== 0) continue // The viewer displays solid and surface geometry.
      if (!geometries.has(geometryId)) {
        const geometry = api.GetGeometry(modelId, geometryId)
        const vertices = api.GetVertexArray(
          geometry.GetVertexData(),
          geometry.GetVertexDataSize()
        )
        const indices = api.GetIndexArray(
          geometry.GetIndexData(),
          geometry.GetIndexDataSize()
        )
        geometry.delete()
        if (!indices.length) continue
        geometries.set(geometryId, { vertices, indices })
      }
      placements.push({
        elementId: expressID,
        geometryId,
        transform: flatTransformation,
        color: [color.x, color.y, color.z, color.w],
      })
    }
  })
  return { geometries, placements, schema: api.GetModelSchema(modelId) }
}

type IfcValue = { value: string | number | boolean }
type IfcField = {
  Name?: { value: string }
  GlobalId?: { value: string }
  HasPropertySets?: { value: number }[]
  HasProperties?: IfcField[]
  Quantities?: IfcField[]
  NominalValue?: IfcValue
  EnumerationValues?: IfcValue[]
  ListValues?: IfcValue[]
  Unit?: { Name?: { value: string }; Prefix?: { value: string } }
} & Partial<Record<`${string}Value`, IfcValue>>

const quantityFields = [
  "LengthValue",
  "AreaValue",
  "VolumeValue",
  "CountValue",
  "WeightValue",
  "TimeValue",
  "NumberValue",
] as const

function readSet(set: IfcField): PropertyGroup[] {
  const values = (set.HasProperties ?? set.Quantities ?? []).flatMap((item) => {
    const name = item.Name?.value
    const list = item.EnumerationValues ?? item.ListValues
    const value =
      list?.map((entry) => entry.value).join(", ") ??
      item.NominalValue?.value ??
      quantityFields
        .map((key) => item[key]?.value)
        .find((entry) => entry !== undefined)
    if (!name || value == null || value === "") return []
    const unit = item.Unit?.Name?.value
    const prefix = item.Unit?.Prefix?.value ?? ""
    return [{ name, value: unit ? `${value} ${prefix}${unit}` : String(value) }]
  })
  const name = set.Name?.value
  return name && values.length ? [{ name, values }] : []
}

export async function readElement(
  api: IfcAPI,
  modelId: number,
  id: number
): Promise<ElementInfo> {
  const item = api.GetLine(modelId, id) as IfcField
  const sets: IfcField[] = await api.properties.getPropertySets(
    modelId,
    id,
    true
  )
  const types: IfcField[] = await api.properties.getTypeProperties(modelId, id)
  const inherited = types.flatMap((type) =>
    (type.HasPropertySets ?? []).map(
      ({ value }) => api.GetLine(modelId, value, true) as IfcField
    )
  )
  // An occurrence's same-name properties take precedence over its type's defaults.
  const groups = new Map<string, Map<string, string>>()
  for (const { name, values } of [...inherited, ...sets].flatMap(readSet)) {
    const group = groups.get(name) ?? new Map<string, string>()
    for (const { name: property, value } of values) group.set(property, value)
    groups.set(name, group)
  }
  return {
    type: api.GetNameFromTypeCode(api.GetLineType(modelId, id)),
    name: item.Name?.value,
    globalId: item.GlobalId?.value,
    sets: Array.from(groups, ([name, values]) => ({
      name,
      values: Array.from(values, ([name, value]) => ({ name, value })),
    })),
  }
}
