import {
  materialNamespace,
  modelNamespace,
  modelRelationship,
  production,
  relationshipNamespace,
  rootRelationships,
} from "@workspace/model-mesh/three-mf-package"
import { strFromU8, strToU8, unzipSync, zipSync } from "fflate"
import { expect, test } from "vitest"
import {
  buildParts,
  children,
  coreChildren,
  parseXml,
  readPackage,
  splitParts,
} from "./model-package"
import { writePackage } from "./write-package"

const modelPath = "3D/Main.model"
const namespace = `xmlns="${modelNamespace}" xmlns:p="${production}" xmlns:m="${materialNamespace}"`
const mesh =
  '<mesh><vertices><vertex x="0" y="0" z="0"/><vertex x="1" y="0" z="0"/><vertex x="0" y="1" z="0"/></vertices><triangles><triangle v1="0" v2="1" v3="2"/></triangles></mesh>'
const rootAt = (path: string) =>
  `<Relationships xmlns="${relationshipNamespace}"><Relationship Type="${modelRelationship}" Target="/${path}" Id="r"/></Relationships>`

function input(xml: string, other: Record<string, Uint8Array> = {}) {
  return new Uint8Array(
    zipSync({
      [rootRelationships]: strToU8(rootAt(modelPath)),
      [modelPath]: strToU8(xml),
      ...other,
    })
  ).buffer
}

async function output(file: File) {
  const entries = unzipSync(new Uint8Array(await file.arrayBuffer()))
  const root = parseXml(
    strFromU8(entries["3D/3dmodel.model"]!)
  ).documentElement!
  return { root, entries }
}

test("merges separate packages with repeated IDs and keeps millimeter placement", async () => {
  const a = readPackage(
    input(`<model ${namespace} unit="inch"><resources>
    <object id="1" name="Inch" type="model">${mesh}</object>
    </resources><build>
    <item objectid="1" transform="1 0 0 0 1 0 0 0 1 2 0 0"/>
    <item objectid="1" transform="1 0 0 0 1 0 0 0 1 3 0 0"/>
    </build></model>`)
  )
  const b = readPackage(
    input(`<model ${namespace}><resources>
    <object id="1" name="Metric" type="model">${mesh}</object>
    </resources><build><item objectid="1"/></build></model>`)
  )
  const { root } = await output(
    writePackage([...buildParts(a), ...buildParts(b)], "combined.3mf", true)
  )
  const [resources] = coreChildren(root, "resources")
  const objects = coreChildren(resources!, "object")
  expect(objects.map((entry) => entry.getAttribute("name"))).toEqual([
    "Inch",
    "Metric",
    "Assembly",
  ])
  const assembly = coreChildren(objects[2]!, "components")[0]!
  const componentList = coreChildren(assembly, "component")
  expect(
    componentList.map((component) => component.getAttribute("objectid"))
  ).toEqual(["1", "1", "2"])
  expect(
    componentList.map(
      (component) => component.getAttribute("transform")!.split(" ")[9]
    )
  ).toEqual(["50.8", "76.19999999999999", "0"])
  expect(
    objects[0]!.getElementsByTagName("vertex").item(1)!.getAttribute("x")
  ).toBe("25.4")
  expect(
    objects[1]!.getElementsByTagName("vertex").item(1)!.getAttribute("x")
  ).toBe("1")
  expect(coreChildren(coreChildren(root, "build")[0]!, "item")).toHaveLength(1)
})

test("splits a single assembly by its direct components and composes transforms", async () => {
  const source = input(
    `<model ${namespace} unit="inch" requiredextensions="p">
  <resources><object id="1" type="model"><components>
    <component objectid="1" p:path="/3D/Parts/p.model" transform="1 0 0 0 1 0 0 0 1 1 0 0"/>
    <component objectid="2" p:path="/3D/Parts/p.model"/>
  </components></object></resources>
  <build><item objectid="1" transform="0 1 0 -1 0 0 0 0 1 2 0 0"/></build></model>`,
    {
      "3D/Parts/p.model":
        strToU8(`<model ${namespace} unit="centimeter"><resources>
      <object id="1" type="model" name="Left">${mesh}</object>
      <object id="2" type="model" name="Right">${mesh}</object>
      <object id="3" type="model" name="Unused">${mesh}</object>
      </resources><build/></model>`),
    }
  )
  const items = splitParts(readPackage(source))
  expect(items).toHaveLength(2)
  const { root, entries } = await output(
    writePackage([items[0]!], "left.3mf", false)
  )
  const [resources, build] = children(root)
  expect(Object.keys(entries)).toHaveLength(3)
  expect(
    coreChildren(resources!, "object").map((element) =>
      element.getAttribute("name")
    )
  ).toEqual(["Left"])
  const [item] = coreChildren(build!, "item")
  expect(item!.getAttribute("transform")).toBe("0 1 0 -1 0 0 0 0 1 50.8 25.4 0")
  expect(root.getElementsByTagName("vertex").item(1)!.getAttribute("x")).toBe(
    "10"
  )
})

test("keeps referenced material resources, triangle indices and texture bytes", async () => {
  const source = input(
    `<model ${namespace} requiredextensions="m"><resources>
    <m:texture2d id="1" path="/3D/Texture/albedo.png" contenttype="image/png"/>
    <m:texture2dgroup id="2" texid="1"><m:tex2coord u="0" v="0"/></m:texture2dgroup>
    <object id="3" type="model" name="Texture" pid="2" pindex="0">
    ${mesh.replace('v1="0"', 'pid="2" p1="0" v1="0"')}</object>
    <object id="4" type="model" name="Unused">${mesh}</object>
  </resources><build><item objectid="3"/></build></model>`,
    {
      "3D/Texture/albedo.png": Uint8Array.of(0x89, 0x50, 0x4e, 0x47),
    }
  )
  const { root, entries } = await output(
    writePackage(buildParts(readPackage(source)), "part.3mf", false)
  )
  expect(root.getAttribute("requiredextensions")).toBe("m")
  const [texture, group, part] = children(children(root)[0]!)
  expect(texture!.getAttribute("path")).toBe("/3D/Textures/1.png")
  expect(group!.getAttribute("texid")).toBe(texture!.getAttribute("id"))
  expect(part!.getAttribute("pid")).toBe(group!.getAttribute("id"))
  expect(
    root.getElementsByTagName("triangle").item(0)!.getAttribute("p1")
  ).toBe("0")
  expect(entries["3D/Textures/1.png"]).toEqual(
    Uint8Array.of(0x89, 0x50, 0x4e, 0x47)
  )
  expect(strFromU8(entries["3D/_rels/3dmodel.model.rels"]!)).toContain(
    "/3D/Textures/1.png"
  )
})

test("reports required unsupported extensions and models without printable objects", () => {
  expect(() =>
    readPackage(
      input(
        `<model ${namespace} xmlns:x="urn:unknown" requiredextensions="x"><resources/><build/></model>`
      )
    )
  ).toThrow("Unsupported required")
  const hidden = input(
    `<model ${namespace}><resources/><build><item objectid="1" printable="false"/></build></model>`
  )
  expect(() => splitParts(readPackage(hidden))).toThrow("No printable")
})

test("keeps textures used by physically based display properties", async () => {
  const source = input(
    `<model ${namespace} requiredextensions="m"><resources>
    <m:texture2d id="11" path="/3D/Texture/a.png" contenttype="image/png"/>
    <m:texture2d id="12" path="/3D/Texture/b.png" contenttype="image/png"/>
    <m:pbmetallictexturedisplayproperties id="13" name="Matte" metallictextureid="12" roughnesstextureid="12"/>
    <m:texture2dgroup id="14" texid="11" displaypropertiesid="13"><m:tex2coord u="0" v="0"/></m:texture2dgroup>
    <object id="15" type="model" pid="14" pindex="0">${mesh}</object>
    </resources><build><item objectid="15"/></build></model>`,
    {
      "3D/Texture/a.png": Uint8Array.of(1),
      "3D/Texture/b.png": Uint8Array.of(2),
    }
  )
  const { root, entries } = await output(
    writePackage(buildParts(readPackage(source)), "part.3mf", false)
  )
  const [, texture, display, group] = children(children(root)[0]!)
  expect(display!.getAttribute("metallictextureid")).toBe(
    texture!.getAttribute("id")
  )
  expect(display!.getAttribute("roughnesstextureid")).toBe(
    texture!.getAttribute("id")
  )
  expect(group!.getAttribute("displaypropertiesid")).toBe(
    display!.getAttribute("id")
  )
  expect(entries["3D/Textures/2.png"]).toEqual(Uint8Array.of(2))
})
