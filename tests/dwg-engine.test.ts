// @vitest-environment node
import { readFile } from "node:fs/promises"
import { expect, test } from "vitest"

const engine = new URL(
  "../apps/web/public/dwg-engine/v1/dotnet.js",
  import.meta.url
).href

test("the published DWG engine preserves the sample's geometry and layers", async () => {
  const { dotnet } = await import(/* @vite-ignore */ engine)
  const runtime = await dotnet.create()
  const { DwgEngine } = await runtime.getAssemblyExports(
    runtime.getConfig().mainAssemblyName
  )
  const input = await readFile(
    new URL("../packages/lib/dwg-conversion/src/bracket.dwg", import.meta.url)
  )
  const dxf = new TextDecoder().decode(DwgEngine.Convert(new Uint8Array(input)))
  const entities = dxf
    .split(/\n +2\nENTITIES\n/)[1]
    ?.split(/\n +0\nENDSEC\n/)[0]

  expect(entities).toContain("\nLWPOLYLINE\n")
  expect(entities?.match(/\nCIRCLE\n/g)).toHaveLength(4)
  expect(entities?.match(/\nLINE\n/g)).toHaveLength(8)
  expect(entities?.match(/\nTEXT\n/g)).toHaveLength(2)
  expect(entities).toContain("\nDrill holes\n")
  expect(entities).toContain("\nCenterlines\n")
})
