import { describe, expect, it } from "vitest"
import { formatText } from "./format-text"

describe("formatText", () => {
  it("adds Han–Latin and Han–digit spaces without rewriting existing spaces or punctuation", () => {
    expect(
      formatText(
        "支持API v2和3种格式 ， 可立即预览 。\né中文 e\u0301测试１２版"
      )
    ).toBe("支持 API v2 和 3 种格式，可立即预览。\né 中文 e\u0301 测试 １２ 版")
    expect(formatText("  （  第1章  ）  \r\n下一句 。  ")).toBe(
      "  （第 1 章）  \r\n下一句。  "
    )
  })

  it("formats around common protected inline syntax and keeps reference destinations", () => {
    const source =
      "查看[中文API](docs/中文API(草案).md) ，或运行 `中文API` 。\n" +
      "链接https://example.com/中文API，仍是同一个URL。\n" +
      '<span title="中文API">中文API</span>\n[参考]: docs/中文API.md'

    expect(formatText(source)).toBe(
      "查看[中文 API](docs/中文API(草案).md)，或运行 `中文API`。\n" +
        "链接 https://example.com/中文API，仍是同一个URL。\n" +
        '<span title="中文API">中文 API</span>\n[参考]: docs/中文API.md'
    )
  })

  it("keeps quoted and tilde fences through their matching closing markers", () => {
    const source = [
      "> ````js",
      "> const 中文API = 1",
      "> ~~~",
      "> ```",
      "> ```` suffix",
      "> ````` ",
      "> 运行API",
      "~~~txt",
      "中文API ，",
      "~~~",
      "另有API",
      "```中文API```后的中文API",
    ].join("\r\n")

    expect(formatText(source)).toBe(
      source
        .replace("运行API", "运行 API")
        .replace("另有API", "另有 API")
        .replace("后的中文API", "后的中文 API")
    )
  })

  it("keeps link targets on continuation lines", () => {
    expect(
      formatText(
        "[中文API](\n  docs/中文API.md\n)\n\n[参考]:\n  docs/中文API.md"
      )
    ).toBe("[中文 API](\n  docs/中文API.md\n)\n\n[参考]:\n  docs/中文API.md")
  })

  it("runs each spacing rule independently and is safe to run twice", () => {
    const source = "中文版API ， 已发布2种格式。"
    expect(
      formatText(source, { mixedSpacing: false, punctuationSpacing: true })
    ).toBe("中文版API，已发布2种格式。")
    expect(
      formatText(source, { mixedSpacing: true, punctuationSpacing: false })
    ).toBe("中文版 API ， 已发布 2 种格式。")
    expect(
      formatText(source, { mixedSpacing: false, punctuationSpacing: false })
    ).toBe(source)
    expect(formatText(formatText(source))).toBe(formatText(source))
  })
})
