import { describe, expect, it, vi } from "vitest"

import { checkDockerfile } from "./check"

describe("checkDockerfile", () => {
  it("reports precise UTF-16 ranges and doc positions in CRLF files", () => {
    const source = "# 合法 🐳\r\nFROM scratch\r\n  RNU echo hello\r\n"
    const [issue] = checkDockerfile(source)
    expect(issue).toMatchObject({
      summary: "unknownInstruction",
      code: "UNKNOWN_INSTRUCTION",
      detail: "Unknown instruction: RNU",
      warning: false,
      location: { line: 3, column: 3 },
    })
    expect(
      source.slice(issue!.location.offset, issue!.location.endOffset)
    ).toBe("RNU")
  })

  it("finds missing base images and missing COPY arguments", () => {
    expect(checkDockerfile("ARG X=1\nRUN echo ok\n")[0]).toMatchObject({
      summary: "missingBase",
      code: "NO_SOURCE_IMAGE",
      warning: false,
      location: { line: 2, column: 1 },
    })
    expect(checkDockerfile("FROM scratch\nCOPY source\n")[0]).toMatchObject({
      summary: "checkArguments",
      code: "ARGUMENT_REQUIRES_AT_LEAST_TWO",
      warning: false,
      location: { line: 2 },
    })
  })

  it("adds localized categories and sorts diagnostics by source location", () => {
    const issues = checkDockerfile(`FROM scratch AS test
MAINTAINER dev@example.com
CMD ["a"]
CMD ["b"]
FROM scratch AS final
SHELL ["unterminated"
`)
    expect(
      issues.map(({ summary, warning, location }) => [
        summary,
        warning,
        location.line,
      ])
    ).toEqual([
      ["useLabel", true, 2],
      ["duplicateInstruction", true, 3],
      ["checkJson", false, 6],
    ])
    expect(
      checkDockerfile("FROM scratch AS test\nFROM scratch AS TEST\n").map(
        ({ summary, warning, location }) => [summary, warning, location.line]
      )
    ).toEqual([
      ["duplicateStage", true, 1],
      ["duplicateStage", true, 2],
    ])
  })

  it("accepts modern BuildKit syntax, Windows escapes and heredocs", () => {
    const modern = `# syntax=docker/dockerfile:1
# check=skip=JSONArgsRecommended
FROM --platform=$BUILDPLATFORM alpine AS build
RUN --mount=type=cache,target=/tmp/cache mkdir -p /out
RUN <<EOF
  echo payload
EOF
FROM scratch
COPY --from=build --link --chmod=755 /out /dest
ADD --unpack=true https://example.invalid/archive.tar /dest/
`
    const windows =
      "# escape=`\nFROM example.invalid/windows:latest\nWORKDIR C:\\app\nCOPY file C:\\app\\file\n"
    expect(checkDockerfile(modern)).toEqual([])
    expect(checkDockerfile(windows)).toEqual([])
  })

  it("allows genuine Docker defaults and marks unrecognized flags as version-sensitive warnings", () => {
    const source = `from scratch
workdir /app
workdir src
ADD --typo=true input /output
COPY --mistake=value source /destination
EXPOSE 80/meow
`
    expect(
      checkDockerfile(source).map(({ summary, warning, detail }) => [
        summary,
        warning,
        detail,
      ])
    ).toEqual([
      ["unknownOption", true, "Unknown flag: typo"],
      ["unknownOption", true, "Unknown flag: mistake"],
      ["checkSyntax", false, "Invalid proto: meow"],
    ])
  })

  it("checks JSON argument types without treating shell tests as exec form", () => {
    const source = `FROM scratch
RUN [ -f /tmp/test ]
RUN --mount=type=cache,target=/tmp ["echo", 1]
CMD ["echo", "ok"]
ENTRYPOINT [false, "/app"]
`
    const issues = checkDockerfile(source)
    expect(
      issues.map(({ code, summary, warning, location }) => [
        code,
        summary,
        warning,
        location.line,
      ])
    ).toEqual([
      ["JSON_ARGUMENT_NOT_STRING", "checkJson", false, 3],
      ["JSON_ARGUMENT_NOT_STRING", "checkJson", false, 5],
    ])
    const { offset, endOffset } = issues[1]!.location
    expect(source.slice(offset, endOffset)).toBe('[false, "/app"]')
  })

  it("clamps a blank continuation diagnostic ending after the last line", () => {
    const source = "FROM scratch\nRUN echo one \\\n" + "     "
    expect(checkDockerfile(source)[0]).toMatchObject({
      summary: "noBlankContinuation",
      warning: true,
      location: { line: 3, column: 1, endOffset: source.length },
    })
  })

  it("allows build stage names that match JavaScript object properties", () => {
    expect(checkDockerfile("FROM scratch AS constructor\n")).toEqual([])
  })

  it("reads a UTF-8 BOM without relying on Node globals", () => {
    vi.stubGlobal("Buffer", undefined)
    let result
    try {
      result = checkDockerfile("\uFEFFFROM scratch\n")
    } finally {
      vi.unstubAllGlobals()
    }
    expect(result).toEqual([])
  })
})
