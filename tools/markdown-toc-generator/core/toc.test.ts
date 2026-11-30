import { describe, expect, it } from "vitest"
import { formatToc } from "./toc"

describe("formatToc", () => {
  it("preserves anchors and nests headings under the nearest shallower entry", () => {
    expect(
      formatToc(
        [
          { level: 1, text: "Install", anchor: "install" },
          { level: 4, text: "Install", anchor: "install-1" },
          { level: 5, text: "Folder [A]", anchor: "folder-a" },
          { level: 4, text: "Upgrade", anchor: "upgrade" },
          { level: 6, text: "Internal", anchor: "internal" },
          { level: 2, text: "FAQ", anchor: "faq" },
        ],
        2,
        5
      )
    ).toBe(
      "- [Install](#install-1)\n  - [Folder \\[A\\]](#folder-a)\n- [Upgrade](#upgrade)\n- [FAQ](#faq)"
    )
  })
})
