import { expect, test } from "vitest"

import { generateRecord, type Settings } from "./record"

const defaults: Settings = {
  domain: "",
  policy: "none",
  reports: "",
  subdomains: "",
  dkim: "r",
  spf: "r",
}

test("builds the relative name and starter policy for any DNS zone", () => {
  expect(generateRecord(defaults)).toEqual({
    name: "_dmarc",
    value: "v=DMARC1; p=none",
    domainError: false,
    reportsError: false,
  })
})

test("normalizes the DNS name and a comma-separated list of reporting mailboxes", () => {
  const result = generateRecord({
    ...defaults,
    domain: " EXAMPLE.COM. ",
    reports: "Ops+DMARC@example.com, MAILTO:reports@bücher.example",
    policy: "quarantine",
    subdomains: "none",
    dkim: "s",
    spf: "s",
  })
  expect(result.name).toBe("_dmarc.example.com")
  expect(result.value).toBe(
    "v=DMARC1; p=quarantine; sp=none; adkim=s; aspf=s; rua=mailto:Ops+DMARC@example.com,mailto:reports@xn--bcher-kva.example"
  )
})

test("escapes URI punctuation in local parts without changing their case", () => {
  const result = generateRecord({
    ...defaults,
    reports: "A!*'/?%#@example.com",
  })
  expect(result.value).toBe(
    "v=DMARC1; p=none; rua=mailto:A%21%2A%27%2F%3F%25%23@example.com"
  )
})

test.each([
  "https://example.com",
  "example.com/path",
  "example.com:443",
  "a..example",
  "127.0.0.1",
  "example",
  "[::1]",
  "-example.com",
  `abc.${"d".repeat(64)}.com`,
  `${"a".repeat(63)}.${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(63)}.com`,
  `${"a".repeat(63)}.${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(57)}`,
  "💢.\u200D",
])(
  "rejects an invalid DNS name %s without blocking copying the policy",
  (domain) => {
    const result = generateRecord({ ...defaults, domain })
    expect(result.domainError).toBe(true)
    expect(result.name).toBe("")
    expect(result.value).toBe("v=DMARC1; p=none")
  }
)

test.each([
  "",
  "bad",
  "@example.com",
  "reports@",
  "a@b@example.com",
  "..reports@example.com",
  "test; p=reject@example.com",
  "report@local",
  `${"a".repeat(65)}@example.com`,
])(
  "withholds the TXT value until all supplied report recipients are valid: %s",
  (address) => {
    const result = generateRecord({
      ...defaults,
      reports: `reports@example.com, ${address}`,
    })
    expect(result.reportsError).toBe(true)
    expect(result.name).toBe("_dmarc")
    expect(result.value).toBe("")
  }
)

test("keeps escaped mailto recipients intact and accepts percent in bare addresses", () => {
  const result = generateRecord({
    ...defaults,
    domain: "news.example.com",
    reports: "mailto:ops%25s@example.com, Ops%Team@example.com",
  })
  expect(result.name).toBe("_dmarc.news.example.com")
  expect(result.value).toBe(
    "v=DMARC1; p=none; rua=mailto:ops%25s@example.com,mailto:Ops%25Team@example.com"
  )
  expect(
    generateRecord({ ...defaults, reports: "mailto:ops%zz@example.com" })
      .reportsError
  ).toBe(true)
})
