import {
  materialNamespace,
  modelNamespace,
  modelRelationship,
  relationshipNamespace,
  rootRelationships,
} from "@workspace/model-mesh/three-mf-package"
import { XMLSerializer } from "@xmldom/xmldom"
import { strToU8, zipSync } from "fflate"
import { coordinate, writeMatrix } from "./core/transform"
import { children, parseXml, placed, resourceId } from "./model-package"
import type { Element } from "@xmldom/xmldom"
import type { Part, Placement } from "./model-package"

const modelPath = "3D/3dmodel.model"
const textureRelationship =
  "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dtexture"
const refersToResource = new Set([
  "pid",
  "texid",
  "matid",
  "displaypropertiesid",
  "speculartextureid",
  "glossinesstextureid",
  "metallictextureid",
  "roughnesstextureid",
])
const axisNames = new Set(["x", "y", "z"])
const serializer = new XMLSerializer()

const types = `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
</Types>`

function supported(element: Element) {
  return (
    (!element.namespaceURI ||
      element.namespaceURI === modelNamespace ||
      element.namespaceURI === materialNamespace) &&
    element.localName !== "metadatagroup"
  )
}

export function writePackage(
  parts: Placement[],
  name: string,
  assembly: boolean
) {
  const doc = parseXml(
    `<model xmlns="${modelNamespace}" xmlns:m="${materialNamespace}" unit="millimeter" xml:lang="en"><resources/><build/></model>`
  )
  const model = doc.documentElement!
  const [resources, build] = children(model) as [Element, Element]
  const entries: Record<string, Uint8Array> = {
    "[Content_Types].xml": strToU8(types),
    [rootRelationships]: strToU8(
      `<Relationships xmlns="${relationshipNamespace}"><Relationship Target="/${modelPath}" Id="model" Type="${modelRelationship}"/></Relationships>`
    ),
  }
  let nextId = 1
  let usesMaterials = false
  const emitted = new Map<Element, string>()
  const visiting = new Set<Element>()
  const textures = new Map<Uint8Array, string>()

  function include(part: Part, id: string) {
    const source = part.resources.get(id)
    if (!source) throw new Error("Missing 3MF resource")
    if (!supported(source))
      throw new Error("Unsupported 3MF resource", { cause: "extension" })
    const previous = emitted.get(source)
    if (previous) return previous
    if (visiting.has(source)) throw new Error("Circular 3MF resource")
    visiting.add(source)
    const clone = copy(part, source)
    const result = String(nextId++)
    clone.setAttribute("id", result)
    resources.appendChild(clone)
    emitted.set(source, result)
    visiting.delete(source)
    return result
  }

  function includeTexture(part: Part, source: Element) {
    const path = source.getAttribute("path")
    const mime = source.getAttribute("contenttype")
    if (!path || (mime !== "image/png" && mime !== "image/jpeg"))
      throw new Error("Invalid 3MF texture")
    const bytes = part.attachment(path)
    const prior = textures.get(bytes)
    if (prior) return prior
    const output = `3D/Textures/${textures.size + 1}.${mime === "image/png" ? "png" : "jpeg"}`
    entries[output] = bytes
    textures.set(bytes, output)
    return output
  }

  function copy(part: Part, source: Element): Element {
    const material = source.namespaceURI === materialNamespace
    const name = source.localName ?? source.tagName
    usesMaterials ||= material
    const result = doc.createElementNS(
      material ? materialNamespace : modelNamespace,
      material ? `m:${name}` : name
    )

    for (const attr of Array.from(source.attributes)) {
      const key = attr.localName ?? attr.name
      if (attr.namespaceURI && attr.namespaceURI !== materialNamespace) continue
      if (key === "thumbnail") continue

      let value = attr.value
      if (refersToResource.has(key)) {
        value = include(part, resourceId(value))
      } else if (key === "pids") {
        value = value
          .trim()
          .split(/\s+/)
          .map((id) => include(part, resourceId(id)))
          .join(" ")
      } else if (source.localName === "vertex" && axisNames.has(key)) {
        value = String(coordinate(value, part.scale))
      }
      if (attr.namespaceURI === materialNamespace) {
        usesMaterials = true
        result.setAttributeNS(materialNamespace, "m:" + key, value)
      } else {
        result.setAttribute(key, value)
      }
    }

    if (source.localName === "component") {
      const component = placed(part, source)
      result.setAttribute("objectid", include(component.part, component.id))
      result.setAttribute("transform", writeMatrix(component.matrix))
    }
    if (material && source.localName === "texture2d")
      result.setAttribute("path", "/" + includeTexture(part, source))

    for (const child of children(source)) {
      if (supported(child)) result.appendChild(copy(part, child))
    }
    return result
  }

  function addPlacement(
    target: Element,
    tag: "item" | "component",
    part: Placement
  ) {
    const element = doc.createElementNS(modelNamespace, tag)
    element.setAttribute("objectid", include(part.part, part.id))
    element.setAttribute("transform", writeMatrix(part.matrix))
    target.appendChild(element)
  }

  if (assembly) {
    const object = doc.createElementNS(modelNamespace, "object")
    const components = doc.createElementNS(modelNamespace, "components")
    object.setAttribute("name", "Assembly")
    object.setAttribute("type", "model")
    object.appendChild(components)
    for (const part of parts) addPlacement(components, "component", part)
    const id = String(nextId++)
    object.setAttribute("id", id)
    resources.appendChild(object)
    const item = doc.createElementNS(modelNamespace, "item")
    item.setAttribute("objectid", id)
    build.appendChild(item)
  } else {
    for (const part of parts) addPlacement(build, "item", part)
  }

  if (usesMaterials) model.setAttribute("requiredextensions", "m")
  if (textures.size) {
    const links = [...textures.values()].map(
      (path, index) =>
        `<Relationship Target="/${path}" Id="texture${index + 1}" Type="${textureRelationship}"/>`
    )
    entries["3D/_rels/3dmodel.model.rels"] = strToU8(
      `<Relationships xmlns="${relationshipNamespace}">${links.join("")}</Relationships>`
    )
  }
  entries[modelPath] = strToU8(serializer.serializeToString(doc))
  return new File([new Uint8Array(zipSync(entries))], name, {
    type: "model/3mf",
  })
}
