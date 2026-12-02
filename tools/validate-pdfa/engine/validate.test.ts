import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { resolve } from "node:path"
import { createValidator, type Validator } from "@typfolio/verapdf-wasm"
import { beforeAll, describe, expect, it } from "vitest"

import { maxChecksPerRule } from "./protocol"
import { validatePdfa, validationError } from "./validate"

const require = createRequire(import.meta.url)
let validator: Validator

beforeAll(async () => {
  const wasm = readFileSync(
    require.resolve("@typfolio/verapdf-wasm/verapdf.wasm")
  )
  validator = await createValidator({ wasm })
})

function pdf(path: string) {
  return readFileSync(resolve("tools/validate-pdfa", path))
}

describe("veraPDF conformance validation", () => {
  it("uses the declared profile and passes a conforming archive copy", () => {
    const { declared, validation } = validatePdfa(
      validator,
      pdf("sample-pdfa-2b.pdf"),
      "auto"
    )
    expect(declared).toEqual(["2b"])
    expect(validation).toMatchObject({
      flavour: "2b",
      compliant: true,
      failedRules: [],
      logs: [],
    })
    expect(validation.totalAssertions).toBeGreaterThan(100)
  })

  it("applies an explicit profile independently of the metadata declaration", () => {
    const { declared, validation } = validatePdfa(
      validator,
      pdf("sample-pdfa-2b.pdf"),
      "1b"
    )
    expect(declared).toEqual(["2b"])
    expect(validation).toMatchObject({ flavour: "1b", compliant: false })
    expect(validation.failedRules.length).toBeGreaterThan(0)
  })

  it("falls back to PDF/A-2b and retains exact counts for sampled failures", () => {
    const { declared, validation } = validatePdfa(
      validator,
      pdf("fixtures/ordinary.pdf"),
      "auto"
    )
    expect(declared).toEqual([])
    expect(validation).toMatchObject({ flavour: "2b", compliant: false })
    const sampled = validation.failedRules.find(
      (rule) => rule.failedChecks > maxChecksPerRule
    )
    expect(sampled?.checks).toHaveLength(maxChecksPerRule)
  })

  it("validates an official PDF/A-4f corpus fixture", () => {
    expect(
      validatePdfa(validator, pdf("fixtures/vera-pdfa-4f.pdf"), "auto")
    ).toMatchObject({
      declared: ["4f"],
      validation: { flavour: "4f", compliant: true },
    })
  })

  it("reports the clause that fails for a declared PDF/A-3b file", () => {
    const { declared, validation } = validatePdfa(
      validator,
      pdf("fixtures/vera-pdfa-3b-failed-attachment.pdf"),
      "auto"
    )
    expect(declared).toEqual(["3b"])
    expect(validation).toMatchObject({ flavour: "3b", compliant: false })
    expect(validation.failedRules).toEqual([
      expect.objectContaining({ clause: "6.8", test: 3, failedChecks: 2 }),
    ])
  })

  it.each([
    ["fixtures/password.pdf", "protected"],
    ["fixtures/vera-pdfa-1b-lzw.pdf", "incomplete"],
    [undefined, "openError"],
  ] as const)(
    "distinguishes an unreadable input %s from a failed check",
    (path, status) => {
      const bytes = path
        ? pdf(path)
        : new TextEncoder().encode("A text file instead of a PDF")
      try {
        validatePdfa(validator, bytes, "auto")
        expect.unreachable("The engine should reject this input")
      } catch (error) {
        expect(validationError(error)).toBe(status)
      }
    }
  )
})
