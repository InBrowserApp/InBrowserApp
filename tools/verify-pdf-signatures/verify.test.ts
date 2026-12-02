// @vitest-environment node
import { readFile } from "node:fs/promises"
import { expect, it } from "vitest"
import { verifyPdf } from "./verify"

function bytes(path: string) {
  return readFile(new URL(path, import.meta.url))
}

async function check(path: string, data = bytes(path)) {
  const input = new File([await data], path, { type: "application/pdf" })
  return verifyPdf(input, new AbortController().signal)
}

it("checks a genuine detached CMS signature and reads its embedded certificate", async () => {
  const result = await check("sample-signed.pdf")
  expect(result.results).toEqual([
    expect.objectContaining({
      status: "intact",
      format: "adbe.pkcs7.detached",
      certificate: expect.objectContaining({
        holder: "InBrowser.App Example Signer",
        issuer: "InBrowser.App Example Signer",
        fingerprint: expect.stringMatching(/^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/),
      }),
    }),
  ])
})

it("separates an earlier signed revision from the current PAdES signature", async () => {
  const result = await check("fixtures/multiple.pdf")
  expect(result.results).toMatchObject([
    { status: "changed", format: "adbe.pkcs7.detached" },
    { status: "intact", format: "ETSI.CAdES.detached" },
  ])
})

it("checks the signed message imprint of an RFC 3161 document timestamp", async () => {
  const result = await check("fixtures/timestamp.pdf")
  expect(result.results).toEqual([
    expect.objectContaining({
      status: "intact",
      timestamp: true,
      format: "ETSI.RFC3161",
      recordedAt: expect.any(Date),
      certificate: expect.objectContaining({
        holder: "InBrowser.App Example Timestamp Authority",
      }),
    }),
  ])
})

it("detects different document bytes in a signed range", async () => {
  const path = "sample-signed.pdf"
  const changed = (await bytes(path))
    .toString("latin1")
    .replace("/MediaBox [ 0 0 480 310 ]", "/MediaBox [ 0 0 480 320 ]")
  const result = await check(
    path,
    Promise.resolve(Buffer.from(changed, "latin1"))
  )
  expect(result.results?.[0]?.status).toBe("invalid")
})

it("treats PDF end padding as part of the same revision", async () => {
  const path = "sample-signed.pdf"
  const padded = Buffer.concat([
    await bytes(path),
    Buffer.from([0, 9, 10, 13, 32]),
  ])
  expect(
    (await check(path, Promise.resolve(padded))).results?.[0]?.status
  ).toBe("intact")
})

it("distinguishes an empty signature field and an encrypted file", async () => {
  expect(await check("fixtures/empty-field.pdf")).toEqual({ results: [] })
  expect(await check("fixtures/encrypted.pdf")).toEqual({
    error: "protectedError",
  })
})

it("reads a PDF 2.0 UTF-8 field name and reports its certification once", async () => {
  const result = await check("fixtures/nested-utf8.pdf")
  expect(result.results).toMatchObject([
    { field: "Review.审批-फ़ाइल", status: "intact" },
  ])
})

it("finds the signing certificate by its embedded short key identifier", async () => {
  const result = await check("fixtures/short-key-id.pdf")
  expect(result.results).toMatchObject([{ status: "intact" }])
})

it("reports CMS containing multiple signer records as unsupported", async () => {
  const result = await check("fixtures/two-cms-signers.pdf")
  expect(result.results).toMatchObject([{ status: "unsupported" }])
})
