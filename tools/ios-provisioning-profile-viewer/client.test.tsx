import { readFileSync } from "node:fs"
import { join } from "node:path"
import { OctetString } from "asn1js"
import {
  ContentInfo,
  EncapsulatedContentInfo,
  id_ContentType_Data,
  SignedData,
} from "pkijs"
import { buildXmlPlist, type PlistDictionary } from "rork-plist"

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"
import { readProfile } from "./read"

const sample = new Uint8Array(
  readFileSync(join(import.meta.dirname, "fixtures/example.mobileprovision"))
)

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("recovers from an unreadable file and shows team, dates and entitlement keys", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input")!
  fireEvent.change(input, {
    target: { files: [new File(["invalid"], "wrong.mobileprovision")] },
  })
  expect((await screen.findByRole("alert")).textContent).toContain(
    messages.invalid
  )
  fireEvent.change(input, {
    target: { files: [new File([sample], "team.mobileprovision")] },
  })
  expect(await screen.findByText("com.example.trailnotes")).toBeTruthy()
  expect(screen.getByText("DEMO123456", { selector: "bdi" })).toBeTruthy()
  expect(screen.getByText("get-task-allow")).toBeTruthy()
  expect(screen.getByText("Provisioned devices (2)")).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

it("opens the example from the file picker", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(sample))
  )
  render(<Client messages={messages} lang="en" />)
  fireEvent.click(screen.getByRole("button", { name: messages.example }))
  expect(
    await screen.findByRole("heading", { name: "Trail Notes Development" })
  ).toBeTruthy()
  expect(screen.getByText("demo.mobileprovision")).toBeTruthy()
})

const encode = (plist: PlistDictionary) => {
  const payload = new TextEncoder().encode(buildXmlPlist(plist))
  const signed = new SignedData({
    version: 1,
    encapContentInfo: new EncapsulatedContentInfo({
      eContentType: id_ContentType_Data,
      eContent: new OctetString({ valueHex: payload.buffer }),
    }),
  })
  return new ContentInfo({
    contentType: ContentInfo.SIGNED_DATA,
    content: signed.toSchema(),
  })
    .toSchema()
    .toBER(false)
}

it("reads the embedded plist in a real CMS SignedData envelope", () => {
  const result = readProfile(sample.buffer)
  expect(result).toMatchObject({
    name: "Trail Notes Development",
    teamIds: ["DEMO123456"],
    appId: "DEMO123456.com.example.trailnotes",
    bundleId: "com.example.trailnotes",
    expires: new Date("2030-10-01T09:00:00Z"),
    devices: ["00008030-0011223344556677", "00008110-0099887766554433"],
  })
  expect(result.entitlements).toContainEqual({
    key: "get-task-allow",
    value: "true",
  })
  expect(result.entitlementPlist).toContain("<key>get-task-allow</key>")
})

it("keeps the App ID prefix distinct from the team and preserves wildcards", () => {
  const result = readProfile(
    encode({
      ExpirationDate: new Date("2020-03-01T00:00:00Z"),
      ProvisionsAllDevices: true,
      Entitlements: {
        "application-identifier": "OLDPREFIX1.com.example.*",
        "com.apple.developer.team-identifier": "NEWTEAM123",
      },
    })
  )
  expect(result).toMatchObject({
    teamIds: ["NEWTEAM123"],
    appId: "OLDPREFIX1.com.example.*",
    bundleId: "com.example.*",
    allDevices: true,
  })
})

it("rejects malformed bytes and unrelated CMS content", () => {
  expect(() => readProfile(new ArrayBuffer(0))).toThrow("Invalid CMS data")
  const data = new ContentInfo({
    contentType: id_ContentType_Data,
    content: new OctetString({ valueHex: new Uint8Array([0]).buffer }),
  })
    .toSchema()
    .toBER(false)
  expect(() => readProfile(data)).toThrow("Expected CMS SignedData")
  expect(() => readProfile(encode({ Name: "Not a profile" }))).toThrow(
    "Invalid provisioning profile"
  )
})

it("highlights the expiry and wildcard in an expired all-devices profile", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input")!
  const bytes = encode({
    ExpirationDate: new Date("2020-03-01T00:00:00Z"),
    ProvisionsAllDevices: true,
    Entitlements: {
      "com.apple.application-identifier": "OLDER12345.com.example.*",
      "com.apple.developer.team-identifier": "TEAM123456",
      "private.example.data": new Uint8Array([0, 1]),
      "private.example.integer": 9007199254740993n,
    },
  })
  fireEvent.change(input, {
    target: { files: [new File([bytes], "expired.mobileprovision")] },
  })
  expect(await screen.findByText("Expired")).toBeTruthy()
  expect(screen.getByText("Wildcard")).toBeTruthy()
  expect(screen.getByText("com.example.*")).toBeTruthy()
  expect(screen.getByText("Provisioned devices · All devices")).toBeTruthy()
})

it("replaces old results and indicates that an empty allowlist has no entitlements", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector("input")!
  const older = new File([], "old.mobileprovision")
  let resolve: (bytes: ArrayBuffer) => void = () => {}
  vi.spyOn(older, "arrayBuffer").mockImplementation(
    () =>
      new Promise((done) => {
        resolve = done
      })
  )
  fireEvent.change(input, { target: { files: [older] } })
  expect(screen.getByText(messages.opening)).toBeTruthy()
  const bytes = encode({
    ExpirationDate: new Date("2030-01-01T00:00:00Z"),
    Entitlements: {},
  })
  fireEvent.change(input, {
    target: { files: [new File([bytes], "empty.mobileprovision")] },
  })
  expect(await screen.findByText(messages.emptyEntitlements)).toBeTruthy()
  await act(async () => resolve(sample.buffer))
  expect(screen.queryByText("Trail Notes Development")).toBeNull()
})
