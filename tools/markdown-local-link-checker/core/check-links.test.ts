import { describe, expect, it, vi } from "vitest"
import { checkLinks, type ProjectFile } from "./check-links"

function file(path: string, contents = ""): ProjectFile {
  return { path, read: async () => contents }
}

describe("Markdown local links", () => {
  it("checks cross-file anchors, images, encoded names, directories and GitHub root paths", async () => {
    const files = [
      file(
        "README.md",
        [
          "[Introduction](#introduction)",
          "[Guide](docs/start.md?view=all#setup-1)",
          "[Details](/docs/start.md#details)",
          "[Custom anchor](docs/start.md#help%3Ainstall)",
          "[Folder](docs/)",
          "[Image][diagram]",
          "[External](https://example.com/missing)",
          "[Other site](//example.com/missing)",
          "[Email](mailto:user@example.com)",
          "",
          "# Introduction",
          "",
          "[diagram]: assets/Flow%20chart.svg#display",
          "",
          "```md",
          "[Code](missing.md)",
          "```",
        ].join("\n")
      ),
      file(
        "docs/start.md",
        [
          "## Setup",
          "## Setup",
          "",
          '<a name="help&#58;install"></a>',
          "",
          "<div id=details>Details</div>",
          "",
          "![Flow chart](../assets/./Flow%20chart.svg)",
          "[Root](../)",
        ].join("\n")
      ),
      file("assets/Flow chart.svg"),
    ]

    expect(await checkLinks(files, new AbortController().signal)).toEqual({
      documents: 2,
      links: 8,
      issues: [],
    })
  })

  it("distinguishes absent targets, missing anchors, invalid encoding and paths outside the folder", async () => {
    const source = [
      "[Missing document](missing.md#setup)",
      "[Wrong case](Docs/start.md)",
      "[Missing heading](docs/start.md#missing)",
      "[Hidden anchor](docs/start.md#commented)",
      "[Outside](../shared.md)",
      "[Absolute](file:///tmp/doc.md)",
      "[Encoding](bad%2Z.md)",
      "[File used as directory](docs/start.md/)",
      "[Here](?view=raw#overview)",
      "",
      "# Overview",
    ].join("\n")

    const report = await checkLinks(
      [
        file("README.md", source),
        file("docs/start.md", "## Setup\n\n<!-- <a name='commented'></a> -->"),
      ],
      new AbortController().signal
    )
    expect(report?.links).toBe(9)
    expect(
      report?.issues.map(({ target, reason }) => [target, reason])
    ).toEqual([
      ["missing.md#setup", "missingTarget"],
      ["Docs/start.md", "missingTarget"],
      ["docs/start.md#missing", "missingAnchor"],
      ["docs/start.md#commented", "missingAnchor"],
      ["../shared.md", "outsideFolder"],
      ["file:///tmp/doc.md", "outsideFolder"],
      ["bad%2Z.md", "invalidEncoding"],
      ["docs/start.md/", "missingTarget"],
    ])
  })

  it("reports unreadable Markdown without mislabeling anchors or reading assets", async () => {
    const readBroken = vi
      .fn()
      .mockRejectedValue(new Error("No read permission"))
    const readImage = vi.fn()
    const report = await checkLinks(
      [
        file("README.md", "[Guide](broken.md#intro)\n![Image](logo.svg)"),
        { path: "broken.md", read: readBroken },
        { path: "logo.svg", read: readImage },
      ],
      new AbortController().signal
    )
    expect(report).toEqual({
      documents: 2,
      links: 2,
      issues: [{ source: "broken.md", target: "", reason: "unreadableFile" }],
    })
    expect(readBroken).toHaveBeenCalledOnce()
    expect(readImage).not.toHaveBeenCalled()
  })

  it("checks HTML destinations and headings without mistaking source line links for heading links", async () => {
    const report = await checkLinks(
      [
        file(
          "README.md",
          [
            "[HTML heading](guide.md#raw-heading)",
            "[Lines](guide.md?plain=1#L3-L4)",
            "[Missing source](missing.md?plain=1#L3)",
            "[Missing heading](guide.md?plain=1#missing)",
            "",
            '<p>Read <a href=" guide.md#raw-heading ">the guide</a>.</p>',
            '<img src="missing.png" alt="Project diagram">',
            "",
            '<!-- <img src="ignored.png"> -->',
          ].join("\n")
        ),
        file("guide.md", "<h2>Raw <em>heading</em></h2>\n\n# Project\nText"),
      ],
      new AbortController().signal
    )
    expect(report?.links).toBe(6)
    expect(
      report?.issues.map(({ target, reason }) => [target, reason])
    ).toEqual([
      ["missing.md?plain=1#L3", "missingTarget"],
      ["guide.md?plain=1#missing", "missingAnchor"],
      ["missing.png", "missingTarget"],
    ])
  })

  it("stops reading files when the folder selection changes", async () => {
    const controller = new AbortController()
    const read = vi.fn(async () => {
      controller.abort()
      return "# Cancelled"
    })
    const readNext = vi.fn()
    expect(
      await checkLinks(
        [
          { path: "a.md", read },
          { path: "b.md", read: readNext },
        ],
        controller.signal
      )
    ).toBeUndefined()
    expect(readNext).not.toHaveBeenCalled()

    const last = new AbortController()
    expect(
      await checkLinks(
        [
          {
            path: "only.md",
            read: async () => {
              last.abort()
              return ""
            },
          },
        ],
        last.signal
      )
    ).toBeUndefined()
  })
})
