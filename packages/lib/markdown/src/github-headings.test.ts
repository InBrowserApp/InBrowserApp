import { describe, expect, it } from "vitest"
import { extractGitHubHeadings } from "./github-headings"

describe("extractGitHubHeadings", () => {
  it("reads ATX and Setext headings, including nested Markdown, but skips code", () => {
    const source = [
      "\uFEFF# Project",
      "",
      "Install",
      "-------",
      "",
      "> ### Optional",
      "",
      "```md",
      "# Not a heading",
      "```",
      "",
      "    # More code",
      "",
      "## FAQ",
    ].join("\n")

    expect(extractGitHubHeadings(source)).toEqual([
      { level: 1, text: "Project", anchor: "project" },
      { level: 2, text: "Install", anchor: "install" },
      { level: 3, text: "Optional", anchor: "optional" },
      { level: 2, text: "FAQ", anchor: "faq" },
    ])
  })

  it("preserves Unicode and uses visible inline text and unique GitHub anchors", () => {
    const source = [
      "# Référence_介绍",
      "## **Référence_介绍**",
      "## Référence_介绍-1",
      "## [API](./docs.md) &amp; `C++` <em>examples</em>",
      "## A<br>B",
      "## ![Logo](logo.svg) Project",
    ].join("\n")

    expect(extractGitHubHeadings(source)).toEqual([
      { level: 1, text: "Référence_介绍", anchor: "référence_介绍" },
      { level: 2, text: "Référence_介绍", anchor: "référence_介绍-1" },
      { level: 2, text: "Référence_介绍-1", anchor: "référence_介绍-1-1" },
      { level: 2, text: "API & C++ examples", anchor: "api--c-examples" },
      { level: 2, text: "A B", anchor: "a-b" },
      { level: 2, text: "Project", anchor: "-project" },
    ])
  })

  it("keeps the spaces left by inline comments and linked badges in anchors", () => {
    expect(
      extractGitHubHeadings(
        "## Docs <!-- omit in toc -->\n## Project [![Status](status.svg)](status) [![License](license.svg)](license)"
      )
    ).toEqual([
      { level: 2, text: "Docs", anchor: "docs-" },
      { level: 2, text: "Project", anchor: "project--" },
    ])
  })

  it("skips YAML front matter and keeps real headings after a leading rule", () => {
    expect(
      extractGitHubHeadings(
        "\uFEFF---\r\n# Page metadata\r\ntitle: Guide\r\npermalink: /guide/\r\n---\r\n\r\n## Setup"
      )
    ).toEqual([{ level: 2, text: "Setup", anchor: "setup" }])
    expect(extractGitHubHeadings("---\n\nSetext title\n---")).toEqual([
      { level: 2, text: "Setext title", anchor: "setext-title" },
    ])
  })

  it("does not produce an empty fragment", () => {
    expect(extractGitHubHeadings("## !!!\n\n```\n# Code\n```")).toEqual([])
  })
})
