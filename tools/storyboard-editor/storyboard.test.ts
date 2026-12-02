import { describe, expect, it } from "vitest"

import {
  blankPanel,
  hasDraft,
  initialBoard,
  movePanel,
  projectFileName,
  readStoryboard,
} from "./storyboard"

describe("storyboard projects", () => {
  it("preserves still images, notes and order when reopening a project", () => {
    const board = {
      ...initialBoard,
      title: "駅のホーム",
      panels: [
        {
          id: "first",
          image: "data:image/webp;base64,AAAA",
          notes: "Wide shot",
        },
        { id: "second", image: null, notes: "A clock.\nCut to the platform." },
      ],
    }
    expect(readStoryboard(JSON.parse(JSON.stringify(board)))).toEqual(board)
    expect(readStoryboard({ ...board, panels: [] }).panels).toEqual([])
  })

  it("rejects duplicate panel IDs and image references outside the project", () => {
    const panel = blankPanel("duplicate")
    expect(() =>
      readStoryboard({ ...initialBoard, panels: [panel, panel] })
    ).toThrow("Invalid storyboard panel")
    expect(() =>
      readStoryboard({
        ...initialBoard,
        panels: [{ ...panel, image: "https://example.com/picture.png" }],
      })
    ).toThrow("Invalid storyboard panel")
    expect(() => readStoryboard({ ...initialBoard, version: 2 })).toThrow(
      "Invalid storyboard"
    )
  })

  it("moves a panel by its stable identity and preserves its content", () => {
    const first = blankPanel("a")
    const second = { ...blankPanel("b"), notes: "Keep this with panel b" }
    const third = blankPanel("c")
    const panels = [first, second, third]
    expect(movePanel(panels, "b", -1)).toEqual([second, first, third])
    expect(movePanel(panels, "b", 1)).toEqual([first, third, second])
    expect(movePanel(panels, "a", -1)).toEqual(panels)
    expect(panels).toEqual([first, second, third])
  })

  it("retains empty layouts as intentional drafts and makes suitable filenames", () => {
    expect(hasDraft(initialBoard)).toBe(false)
    expect(hasDraft({ ...initialBoard, panels: [] })).toBe(true)
    expect(
      hasDraft({ ...initialBoard, panels: [blankPanel("a"), blankPanel("b")] })
    ).toBe(true)
    expect(projectFileName("夜景 / Take 2")).toBe(
      "夜景 _ Take 2.storyboard.json"
    )
    expect(projectFileName(" ... ")).toBe("storyboard.storyboard.json")
  })
})
