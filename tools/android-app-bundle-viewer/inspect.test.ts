// @vitest-environment node

import { expect, it } from "vitest"
import protobuf from "protobufjs/minimal.js"
import { createZip } from "@workspace/archive/write-zip"
import { sampleBundle } from "./example"
import { inspectBundle } from "./inspect"
import { readManifest } from "./read-manifest"

const { Writer } = protobuf
const android = "http://schemas.android.com/apk/res/android"

function attribute(namespace: string, name: string, value: string | number) {
  const writer = new Writer()
    .uint32(10)
    .string(namespace)
    .uint32(18)
    .string(name)
  if (typeof value === "string") return writer.uint32(26).string(value).finish()
  const primitive = new Writer().uint32(48).int32(value).finish()
  const item = new Writer().uint32(58).bytes(primitive).finish()
  return writer.uint32(50).bytes(item).finish()
}

it("reads AAPT2 raw and compiled attributes and combines the version code halves", () => {
  const manifest = new Writer()
    .uint32(26)
    .string("manifest")
    .uint32(34)
    .bytes(attribute("", "package", "com.example.version"))
    .uint32(34)
    .bytes(attribute(android, "versionCodeMajor", 1))
    .uint32(34)
    .bytes(attribute(android, "versionCode", -1))
    .uint32(34)
    .bytes(attribute(android, "versionName", "@string/release_name"))
    .uint32(34)
    .bytes(attribute("urn:example", "versionCode", 999))
    .finish()
  const document = new Writer().uint32(10).bytes(manifest).finish()

  expect(readManifest(document)).toEqual({
    packageName: "com.example.version",
    versionName: "@string/release_name",
    versionCode: "8589934591",
    minSdk: undefined,
    targetSdk: undefined,
  })
})

it("opens a bundle and reports native libraries only for their module", async () => {
  expect(await inspectBundle(await sampleBundle())).toEqual({
    packageName: "com.example.trailnotes",
    versionName: "1.4.0",
    versionCode: "10400",
    minSdk: "24",
    targetSdk: "35",
    modules: [
      { name: "base", abis: [] },
      { name: "offline_maps", abis: ["arm64-v8a", "x86_64"] },
    ],
  })
})

it("rejects a generic ZIP with no BundleConfig.pb and a bundle with no base manifest", async () => {
  for (const [path, message] of [
    ["notes.txt", "Missing Android bundle configuration"],
    [
      "BundleConfig.pb",
      "Archive entry not found: base/manifest/AndroidManifest.xml",
    ],
  ] as const) {
    const zip = await createZip(
      [{ path, file: new File(["test"], path) }],
      0,
      new AbortController().signal,
      () => {}
    )
    await expect(inspectBundle(new File([zip], "broken.aab"))).rejects.toThrow(
      message
    )
  }
})
