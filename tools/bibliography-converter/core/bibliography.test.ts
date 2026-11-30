// @vitest-environment jsdom
import { plugins } from "@citation-js/core"
import { describe, expect, it, vi } from "vitest"
import { renderBibliography, styleReferences } from "./bibliography"

const book = {
  id: "book",
  type: "book",
  author: [{ family: "Smith", given: "John" }],
  title: "Field notes & <i>studies</i>",
  publisher: "University Press",
  issued: { "date-parts": [[2024]] },
}
const article = {
  id: "book",
  type: "article-journal",
  author: [{ family: "Zhou", given: "Li" }],
  title: "Measurements",
  "container-title": "Methods Quarterly",
  volume: "2",
  issue: "3",
  page: "4-12",
  issued: { "date-parts": [[2023]] },
}
const personal = {
  id: "personal",
  type: "personal_communication",
  author: [{ family: "Ng", given: "Ed" }],
  issued: { "date-parts": [[2022]] },
}

describe("styleReferences", () => {
  it.each([
    [
      "apa",
      "Smith, J. (2024). Field notes & studies. University Press.",
      "Zhou, L. (2023). Measurements. Methods Quarterly, 2(3), 4–12.",
    ],
    [
      "mla",
      "Smith, John. Field Notes & Studies. University Press, 2024.",
      "Zhou, Li. “Measurements.” Methods Quarterly, vol. 2, no. 3, 2023, pp. 4–12.",
    ],
    [
      "chicago",
      "Smith, John. 2024. Field Notes & Studies. University Press.",
      "Zhou, Li. 2023. “Measurements.” Methods Quarterly 2 (3): 4–12.",
    ],
  ] as const)(
    "formats journal articles and books with %s and keeps records that share an ID",
    (style, first, second) => {
      const result = styleReferences(
        JSON.stringify([article, book]),
        "auto",
        style
      )
      expect(result).toMatchObject({
        state: "converted",
        count: 2,
        output: first + "\n" + second,
        bibliography: { count: 2 },
      })
      if (result.state !== "converted") throw new Error(result.state)
      expect(result.bibliography?.html).toContain("<i>Methods Quarterly</i>")
      expect(result.bibliography?.html).toContain('style="font-style:normal;"')
      expect(result.bibliography?.html).toContain("text-indent:-0.5in")
    },
    20_000
  )

  it("handles personal communications omitted from an APA bibliography", () => {
    expect(
      styleReferences(JSON.stringify([personal, book]), "json", "apa")
    ).toMatchObject({
      state: "converted",
      count: 2,
      bibliography: { count: 1 },
    })
    expect(
      styleReferences(JSON.stringify(personal), "auto", "apa")
    ).toMatchObject({
      state: "converted",
      count: 1,
      output: "",
      bibliography: { count: 0 },
    })
  })

  it("distinguishes invalid input from a failed formatting operation", () => {
    expect(styleReferences("[]", "auto", "apa")).toEqual({
      state: "inputError",
    })
    const format = vi
      .spyOn(plugins.output, "format")
      .mockImplementationOnce(() => {
        throw new Error("Unable to format")
      })
    try {
      expect(styleReferences(JSON.stringify(book), "json", "apa")).toEqual({
        state: "outputError",
      })
    } finally {
      format.mockRestore()
    }
  })
})

describe("renderBibliography", () => {
  it("preserves emphasis but strips active markup and unexpected presentation attributes", () => {
    const result = renderBibliography(
      '<div class="csl-bib-body"><div class="csl-entry" onclick="danger()">' +
        '<i class="csl-entry" style="font-style:normal;">Title</i>' +
        '<span style="font-weight:normal;"> Notes</span>' +
        '<span style="background-image:url(https://example.com/test)"> Archive</span>' +
        '<img src="https://example.com/test"><script>danger()</script>' +
        '<div class="other"> Reference</div></div></div>',
      "apa"
    )
    expect(result.output).toBe("Title Notes Archive Reference")
    expect(result.bibliography.html).toContain("<i>Title</i>")
    expect(result.bibliography.html).toContain('style="font-weight:normal;"')
    expect(result.bibliography.html).not.toMatch(
      /javascript|script|onclick|https:|class="other"|<img/
    )
  })
})
