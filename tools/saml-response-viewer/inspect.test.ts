// @vitest-environment jsdom

import { expect, it } from "vitest"

import { example } from "./example"
import { inspectResponse } from "./inspect"

const PROTOCOL = "urn:oasis:names:tc:SAML:2.0:protocol"
const ASSERTION = "urn:oasis:names:tc:SAML:2.0:assertion"

it("extracts the response, audience and both validity windows from real form data", () => {
  const xml = example.replace("alex@example.com", "智@example.com")
  const base64 = Buffer.from(xml).toString("base64")
  expect(base64).toContain("+")
  const form = new URLSearchParams({ RelayState: "next", SAMLResponse: base64 })
  const report = inspectResponse(form.toString())

  expect(report).toMatchObject({ xml, encrypted: false })
  if ("error" in report) throw new Error(report.error)
  expect(report.fields).toContainEqual({
    label: "Destination",
    values: ["https://app.example.com/saml/acs"],
  })
  expect(report.assertions[0]?.fields).toEqual(
    expect.arrayContaining([
      { label: "Audience", values: ["https://app.example.com/saml"] },
      { label: "NotBefore", values: ["2026-04-18T09:29:30Z"] },
    ])
  )
  expect(report.assertions[0]?.confirmations[0]).toContainEqual({
    label: "NotOnOrAfter",
    values: ["2026-04-18T09:35:00Z"],
  })
  expect(inspectResponse(base64)).toEqual(report)
  expect(inspectResponse(encodeURIComponent(base64))).toEqual(report)
  expect(inspectResponse(`RelayState=next&SAMLResponse=${base64}`)).toEqual(
    report
  )
  form.set("SAMLResponse", base64.slice(0, 64) + " " + base64.slice(64))
  expect(inspectResponse(form.toString())).toEqual(report)
})

it("retains the audiences belonging to each independent restriction", () => {
  const xml = `<Response xmlns="${PROTOCOL}" xmlns:a="${ASSERTION}">
    <a:Assertion>
      <a:Conditions>
        <a:AudienceRestriction>
          <a:Audience>https://one.example.com</a:Audience>
          <a:Audience>https://two.example.com</a:Audience>
        </a:AudienceRestriction>
        <a:AudienceRestriction>
          <a:Audience>https://three.example.com</a:Audience>
        </a:AudienceRestriction>
      </a:Conditions>
    </a:Assertion>
  </Response>`
  expect(inspectResponse(xml)).toMatchObject({
    assertions: [
      {
        fields: expect.arrayContaining([
          {
            label: "AudienceRestriction 1",
            values: ["https://one.example.com", "https://two.example.com"],
          },
          {
            label: "AudienceRestriction 2",
            values: ["https://three.example.com"],
          },
        ]),
      },
    ],
  })
})

it("retains nested status codes and distinguishes an encrypted assertion from plaintext", () => {
  const xml = `<Response xmlns="${PROTOCOL}" xmlns:a="${ASSERTION}">
    <Status><StatusCode Value="Responder"><StatusCode Value="AuthnFailed"/></StatusCode>
    <StatusMessage>Access denied</StatusMessage></Status>
    <EncryptedAssertion xmlns="urn:example:other"/>
    <a:EncryptedAssertion/>
  </Response>`
  expect(inspectResponse(xml)).toMatchObject({
    fields: [
      { label: "StatusCode", values: ["Responder", "AuthnFailed"] },
      { label: "StatusMessage", values: ["Access denied"] },
      ...["Issuer", "Destination", "InResponseTo", "IssueInstant", "ID"].map(
        (label) => ({ label, values: [] })
      ),
    ],
    encrypted: true,
    assertions: [],
  })
})

it.each([
  ["bad % encoding", "invalidEncoding"],
  ["<Response", "invalidXml"],
  [`<Response xmlns="${PROTOCOL}"><Status>`, "invalidXml"],
  ["<Response/>", "wrongRoot"],
  [`<a:Assertion xmlns:a="${ASSERTION}"/>`, "wrongRoot"],
])("distinguishes unusable input %s", (input, error) => {
  expect(inspectResponse(input)).toEqual({ error })
})
